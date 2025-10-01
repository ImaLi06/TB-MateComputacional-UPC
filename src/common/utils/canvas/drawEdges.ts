import type { Edge } from "../../types/edge";
import type { Node } from "../../types/node";
import type { Plane } from "../../types/plane";
import getCanvasCoord from "../helpers/getCanvasCoord";

export default function drawEdges(
    graph: React.RefObject<Edge[][]>,
    context: CanvasRenderingContext2D,
    nodeList: Node[],
    plane: Plane
){
    for(const nodeInd of graph.current){
        for(const edge of nodeInd){
            drawEdge(context, plane, edge, nodeList);
        }
    }
}

function drawEdge(
    context: CanvasRenderingContext2D,
    plane: Plane,
    edge: Edge,
    nodeList: Node[]
){
    const iCoord = getCanvasCoord(plane, {x: nodeList[edge.pA].x, y: nodeList[edge.pA].y});
    const fCoord = getCanvasCoord(plane, {x: nodeList[edge.pB].x, y: nodeList[edge.pB].y});
    context.beginPath();
    context.moveTo(iCoord.newX, iCoord.newY);
    context.lineTo(fCoord.newX, fCoord.newY);
    context.strokeStyle = "#769CD9";
    context.lineWidth = 8;
    context.stroke();
}