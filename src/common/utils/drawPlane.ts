import type { Node } from "../types/node";
import type { Plane } from "../types/plane";

export default function drawPlane(
    nodeList: Node[],
    plane: Plane,
    context: CanvasRenderingContext2D
){
    const left = window.innerWidth*-1;
    const right = window.innerWidth;
    const top = window.innerHeight;
    const bottom = window.innerHeight*-1;



    for(let node of nodeList){
        if( node.x + node.r >= left && node.x - node.r <= right && node.y + node.r >= bottom && node.y - node.r <= top){
            drawNode(node, context, plane);
        }
    }
}

function drawNode(
    node: Node, 
    context: CanvasRenderingContext2D,
    plane: Plane
){
    const x =  (window.innerWidth/2) + (node.x - plane.x);
    const y =  (window.innerHeight/2) + (plane.y - node.y);

    context.beginPath();
    context.fillStyle = "#515CC6";
    context.arc(x, y, node.r, 0, Math.PI * 2, true);
    context.fill();
}