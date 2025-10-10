import type { Node, NodeList } from "../../types/node";
import type { Plane } from "../../types/plane";
import getCanvasCoord from "../helpers/getCanvasCoord";

export default function drawNodes(
    nodeList: NodeList,
    plane: Plane,
    context: CanvasRenderingContext2D, 
    selectedNode: number,
){
    for(let i = 0; i < nodeList.length; i++){
        if(nodeList[i] == null) continue;
        drawNode(nodeList[i]!, context, plane, i, selectedNode);
    }
}

function drawNode(
    node: Node, 
    context: CanvasRenderingContext2D,
    plane: Plane,
    ind: number,
    selectedNode: number
){
    const canvasCoord = getCanvasCoord(plane, {x: node.x, y: node.y});

    context.beginPath();
    context.fillStyle = "#515CC6";
    context.arc(canvasCoord.newX, canvasCoord.newY, node.r, 0, Math.PI * 2, true);
    context.fill();
    context.font = "10px Arial";
    context.textAlign = "center";
    context.fillStyle = "#ffffffff";
    context.fillText(`${ind+1}`, canvasCoord.newX, canvasCoord.newY + 3);
    
    if(ind == selectedNode) {
        context.beginPath();
        context.strokeStyle = "#ffae00ff";
        context.lineWidth = 4;
        context.arc(canvasCoord.newX, canvasCoord.newY, node.r, 0, Math.PI * 2, true);
        context.stroke();
    }


    if(node.label != null){
        context.font = "10px Arial";
        context.textAlign = "center";
        context.fillStyle = "#fe0000ff";
        context.fillText(`${node.label}`, canvasCoord.newX, canvasCoord.newY - 15);
    }
}