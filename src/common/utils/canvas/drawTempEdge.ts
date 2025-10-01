import type { Plane } from "../../types/plane";
import type { TempEdge } from "../../types/tempEdge";
import getCanvasCoord from "../getCanvasCoord";

export default function drawTempEdge(
    context: CanvasRenderingContext2D,
    tempEdge: TempEdge|null,
    plane: Plane
){
    console.log(tempEdge);
    if(tempEdge == null) return;
    const iCoord = getCanvasCoord(plane, {x: tempEdge.ix, y: tempEdge.iy});
    const fCoord = getCanvasCoord(plane, {x: tempEdge.fx, y: tempEdge.fy});
    context.beginPath();
    context.moveTo(iCoord.newX, iCoord.newY);
    context.lineTo(fCoord.newX, fCoord.newY);
    context.strokeStyle = "#769CD9";
    context.lineWidth = 8;
    context.stroke();
}