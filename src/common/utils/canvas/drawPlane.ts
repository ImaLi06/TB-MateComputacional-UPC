import type { Edge } from "../../types/edge";
import type { Node, NodeList } from "../../types/node";
import type { Plane } from "../../types/plane";
import type { TempEdge } from "../../types/tempEdge";
import drawAxes from "./drawAxes";
import drawCoorNumbers from "./drawCoorNumbers";
import drawEdges from "./drawEdges";
import drawNodes from "./drawNodes";
import drawTempEdge from "./drawTempEdge";


export default function drawPlane(
    nodeList: NodeList,
    plane: Plane,
    context: CanvasRenderingContext2D,
    selectedNode: number,
    tempEdge: TempEdge|null,
    graph: React.RefObject<Array<number[]|null>>,
    hashGraph: Map<string, Edge|null>
){
    drawCoord(context, plane);
    drawEdges(graph, context, nodeList, plane, hashGraph);
    drawTempEdge(context, tempEdge, plane);
    drawNodes(nodeList, plane, context, selectedNode);
}

function drawCoord(
    context: CanvasRenderingContext2D,
    plane: Plane
){
    drawAxes(context, plane);
    drawCoorNumbers(context, plane);
}