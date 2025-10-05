import type { Plane } from "../../types/plane";
import type { TempEdge } from "../../types/tempEdge";
import getCanvasCoord from "../helpers/getCanvasCoord";

export default function drawTempEdge(
    context: CanvasRenderingContext2D,
    tempEdge: TempEdge|null,
    plane: Plane
){
    if(tempEdge == null) return;
    const iCoord = getCanvasCoord(plane, {x: tempEdge.ix, y: tempEdge.iy});
    const fCoord = getCanvasCoord(plane, {x: tempEdge.fx, y: tempEdge.fy});
    const headLength = 18;

    const xDistance = iCoord.newX - fCoord.newX;
    const yDistance = iCoord.newY - fCoord.newY;

    const mainAngle = Math.atan2(yDistance, xDistance);

    const len = Math.sqrt(xDistance*xDistance + yDistance*yDistance);
    const unitX = xDistance / len;
    const unitY = yDistance / len;

    const factor = 0.8;
    const lineX = fCoord.newX + unitX * headLength*factor;
    const lineY = fCoord.newY + unitY * headLength*factor;

    context.strokeStyle = "#769CD9";
    context.fillStyle = "#769CD9";
    context.lineWidth = 8;
    context.beginPath();
    context.moveTo(iCoord.newX, iCoord.newY);
    context.lineTo(lineX, lineY);
    context.stroke();

    context.beginPath();
    context.moveTo(fCoord.newX, fCoord.newY);
    context.lineTo(
        fCoord.newX + headLength * Math.cos(mainAngle - Math.PI / 6),
        fCoord.newY + headLength * Math.sin(mainAngle - Math.PI / 6)
    );
    context.lineTo(
        fCoord.newX + headLength * Math.cos(mainAngle + Math.PI / 6),
        fCoord.newY + headLength * Math.sin(mainAngle + Math.PI / 6)
    );
    context.closePath();
    context.fill();
}