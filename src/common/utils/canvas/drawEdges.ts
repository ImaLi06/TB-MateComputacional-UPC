import type { Node } from "../../types/node";
import type { Plane } from "../../types/plane";
import getCanvasCoord from "../helpers/getCanvasCoord";

export default function drawEdges(
    graph: React.RefObject<number[][]>,
    context: CanvasRenderingContext2D,
    nodeList: Node[],
    plane: Plane
){
    for(let ind = 0; ind < graph.current.length; ind++){
        for(const dest of graph.current[ind]){
            drawEdge(context, plane, ind, dest, nodeList);
        }
    }
}

function drawEdge(
    context: CanvasRenderingContext2D,
    plane: Plane,
    from: number,
    to: number,
    nodeList: Node[]
){
    const iCoord = getCanvasCoord(plane, {x: nodeList[from].x, y: nodeList[from].y});
    const fCoord = getCanvasCoord(plane, {x: nodeList[to].x, y: nodeList[to].y});
    const headLength = 15;
    const dx = fCoord.newX - iCoord.newX;
    const dy = fCoord.newY - iCoord.newY;
    const angle = Math.atan2(dy, dx);

    const len = Math.sqrt(dx*dx + dy*dy);
    const unitX = dx / len;
    const unitY = dy / len;

    const lineX = fCoord.newX - unitX * headLength;
    const lineY = fCoord.newY - unitY * headLength;


    context.strokeStyle = "#769CD9";
    context.lineWidth = 8;
    context.fillStyle = "#769CD9";
  //PALO
    context.beginPath();
    context.moveTo(iCoord.newX, iCoord.newY);
    context.lineTo(lineX, lineY);
    context.stroke();

  //TRIANGULO
    context.beginPath();
    context.moveTo(fCoord.newX, fCoord.newY);
    context.lineTo(
        fCoord.newX - headLength * Math.cos(angle - Math.PI / 6),
        fCoord.newY - headLength * Math.sin(angle - Math.PI / 6)
    );
    context.lineTo(
        fCoord.newX - headLength * Math.cos(angle + Math.PI / 6),
        fCoord.newY - headLength * Math.sin(angle + Math.PI / 6)
    );
    context.closePath();
    context.fill();
}