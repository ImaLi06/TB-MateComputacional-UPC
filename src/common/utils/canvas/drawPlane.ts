import type { Node } from "../../types/node";
import type { Plane } from "../../types/plane";
import drawAxes from "./drawAxes";
import drawCoorNumbers from "./drawCoorNumbers";
import drawNodes from "./drawNodes";


export default function drawPlane(
    nodeList: Node[],
    plane: Plane,
    context: CanvasRenderingContext2D,
    selectedNode: number
){
    drawCoord(context, plane);
    drawNodes(nodeList, plane, context, selectedNode);
}

function drawCoord(
    context: CanvasRenderingContext2D,
    plane: Plane
){
    drawAxes(context, plane);
    drawCoorNumbers(context, plane);
}