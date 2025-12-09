import dagre from 'dagre';
import type { LearningPath, SkillNode } from '../schema';

/**
 * Service to process and valid raw Learning Paths from the LLM.
 * Responsibilities:
 * 1. Validate Graph Integrity (Cycle Detection, Orphan Checks).
 * 2. Calculate Visual Layout (Auto-positioning).
 */
export class RoadmapProcessor {

    /**
     * Main entry point. Intake a raw roadmap, validate it, and return it with layout coordinates.
     * @throws {Error} If cycles or orphans are detected.
     */
    static process(roadmap: LearningPath): LearningPath {
        // 1. Deep Clone to avoid mutating inputs unexpectedly (safety first)
        const processedNodes = JSON.parse(JSON.stringify(roadmap.nodes)) as SkillNode[];

        // 2. Validate Graph Logic
        this.validateGraphIntegrity(processedNodes);

        // 3. Apply Auto-Layout
        this.applyDagreLayout(processedNodes);

        // 4. Return enriched roadmap
        return {
            ...roadmap,
            nodes: processedNodes,
        };
    }

    /**
     * Validates that the node list forms a valid Directed Acyclic Graph (DAG).
     * Checks for:
     * - Orphaned Prerequisites (depending on a node that doesn't exist).
     * - Circular Dependencies (A -> B -> A).
     */
    private static validateGraphIntegrity(nodes: SkillNode[]): void {
        const nodeMap = new Map<string, SkillNode>();
        nodes.forEach(node => nodeMap.set(node.node_id, node));

        // 1. Orphan Check
        for (const node of nodes) {
            for (const prereqId of node.prerequisites) {
                if (!nodeMap.has(prereqId)) {
                    throw new Error(`Integrity Error: Node '${node.node_id}' (${node.title}) depends on non-existent node '${prereqId}'.`);
                }
            }
        }

        // 2. Cycle Detection (DFS)
        const visited = new Set<string>(); // Visited in current recursion stack
        const checked = new Set<string>(); // Fully verified nodes (optimization)

        const visit = (nodeId: string, path: string[]) => {
            if (checked.has(nodeId)) return;
            if (visited.has(nodeId)) {
                throw new Error(`Circular Dependency Detected: ${path.join(' -> ')} -> ${nodeId}`);
            }

            visited.add(nodeId);
            path.push(nodeId);

            const node = nodeMap.get(nodeId);
            if (node) {
                for (const prereqId of node.prerequisites) {
                    visit(prereqId, path);
                }
            }

            path.pop();
            visited.delete(nodeId);
            checked.add(nodeId);
        };

        for (const node of nodes) {
            visit(node.node_id, []);
        }
    }

    /**
     * pure calculation of X/Y coordinates using Dagre.
     * Mutates the passed nodes array to include layout data.
     */
    private static applyDagreLayout(nodes: SkillNode[]): void {
        const g = new dagre.graphlib.Graph();

        // Configure Layout settings
        g.setGraph({
            rankdir: 'TB', // Top-to-Bottom flow
            nodesep: 50,   // Horizontal spacing between nodes
            ranksep: 100,  // Vertical spacing between ranks
            marginx: 20,
            marginy: 20,
        });

        g.setDefaultEdgeLabel(() => ({}));

        // Add Nodes
        // Assumed card dimensions: Width 250px, Height 100px (approx) for layout calculation
        const NODE_WIDTH = 250;
        const NODE_HEIGHT = 120;

        nodes.forEach(node => {
            g.setNode(node.node_id, { width: NODE_WIDTH, height: NODE_HEIGHT });
        });

        // Add Edges
        // NOTE: In DAGs, if A depends on B, the arrow usually points B -> A (Pre req -> Next Step)
        // or A -> B (Step -> Next Step).
        // For a "Prerequisite" relationship: You must do B before A.
        // So visual flow should be B (top) -> A (bottom).
        // Edge: B -> A.
        nodes.forEach(node => {
            node.prerequisites.forEach(prereqId => {
                g.setEdge(prereqId, node.node_id);
            });
        });

        // Run Layout
        dagre.layout(g);

        // Apply coordinates back to nodes
        nodes.forEach(node => {
            const layoutNode = g.node(node.node_id);
            if (layoutNode) {
                // Dagre gives center coordinates; often UI wants top-left. 
                // We'll store center for generic use or adjust if needed.
                // Let's store pure Dagre output (center) and let UI handle offset if needed,
                // OR adjust to top-left here. Let's stick to center as it's standard for node graphs.
                // Actually, for absolute positioning in CSS, top-left is easier.
                // x_topLeft = x_center - width/2

                node.layout = {
                    x: layoutNode.x - (NODE_WIDTH / 2),
                    y: layoutNode.y - (NODE_HEIGHT / 2),
                };
            }
        });
    }
}
