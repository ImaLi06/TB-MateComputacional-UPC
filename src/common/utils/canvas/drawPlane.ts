import type { Node } from "../../types/node";
import type { Plane } from "../../types/plane";
import getCanvasCoord from "../getCanvasCoord";
import drawAxes from "./drawAxes";
import drawCoorNumbers from "./drawCoorNumbers";

export default function drawPlane(
    nodeList: Node[],
    plane: Plane,
    context: CanvasRenderingContext2D
){
    const leftLimit = window.innerWidth*-1;
    const rightLimit = window.innerWidth;
    const topLimit = window.innerHeight;
    const bottomLimit = window.innerHeight*-1;

    drawCoord(context, plane)

    for(let node of nodeList){
        if( node.x + node.r >= leftLimit && 
            node.x - node.r <= rightLimit && 
            node.y + node.r >= bottomLimit && 
            node.y - node.r <= topLimit
        ){
            drawNode(node, context, plane);
        }
    }
}

function drawNode(
    node: Node, 
    context: CanvasRenderingContext2D,
    plane: Plane,
){
    const canvasCoord = getCanvasCoord(plane, {x: node.x, y: node.y});
    console.log(node);

    context.beginPath();
    context.fillStyle = "#515CC6";
    context.arc(canvasCoord.newX, canvasCoord.newY, node.r, 0, Math.PI * 2, true);
    context.fill();
}

function drawCoord(
    context: CanvasRenderingContext2D,
    plane: Plane
){
    drawAxes(context, plane);
    drawCoorNumbers(context, plane);
}