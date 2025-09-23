import type { Node } from "../../types/node";
import type { Plane } from "../../types/plane";
import drawAxes from "./drawAxes";

export default function drawPlane(
    nodeList: Node[],
    plane: Plane,
    context: CanvasRenderingContext2D
){
    const leftLimit = window.innerWidth*-1;
    const rightLimit = window.innerWidth;
    const topLimit = window.innerHeight;
    const bottomLimit = window.innerHeight*-1;

    drawCoord(context, {leftLimit, rightLimit, topLimit, bottomLimit}, plane)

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
    const x =  (window.innerWidth/2) + (node.x - plane.x);
    const y =  (window.innerHeight/2) + (plane.y - node.y);

    context.beginPath();
    context.fillStyle = "#515CC6";
    context.arc(x, y, node.r, 0, Math.PI * 2, true);
    context.fill();
}

function drawCoord(
    context: CanvasRenderingContext2D,
    limits: {leftLimit: number, rightLimit: number, topLimit: number, bottomLimit: number},
    plane: Plane
){
    const {leftLimit, rightLimit, topLimit, bottomLimit} = limits

    drawAxes(context, plane);

    let xCoordNumber = plane.x;
    let nCoord = 0;
    while(xCoordNumber <= rightLimit){
        drawText(`${nCoord}`, context, (window.innerWidth/2)+xCoordNumber, window.innerHeight/2);
        xCoordNumber += 50;
        nCoord++;
    }
}

function drawText(
    value: string, 
    context: CanvasRenderingContext2D,
    x: number,
    y: number
){
    context.font = "10px serif";
    context.fillText(value, x, y);
}