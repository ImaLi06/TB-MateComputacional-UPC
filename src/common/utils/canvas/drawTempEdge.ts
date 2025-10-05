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
    const r = 10;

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
/*
function drawEdge(
    context: CanvasRenderingContext2D,
    plane: Plane,
    from: number,
    to: number,
    nodeList: Node[],
    hashGraph: Map<String, Edge|null>
){
    const iCoord = getCanvasCoord(plane, {x: nodeList[from].x, y: nodeList[from].y});
    const fCoord = getCanvasCoord(plane, {x: nodeList[to].x, y: nodeList[to].y});
    const headLength = 18;
    const r = nodeList[0].r

    const xDistance = iCoord.newX - fCoord.newX;
    const yDistance = iCoord.newY - fCoord.newY;

    const mainAngle = Math.atan2(yDistance, xDistance);
    const triYDistance = r * Math.sin(mainAngle);
    const triXDistance = r * Math.cos(mainAngle);

    const mainPointX = fCoord.newX + triXDistance;
    const mainPointY = fCoord.newY + triYDistance;

    const len = Math.sqrt(xDistance*xDistance + yDistance*yDistance);
    const unitX = xDistance / len;
    const unitY = yDistance / len;

    const lineX = fCoord.newX + unitX * headLength;
    const lineY = fCoord.newY + unitY * headLength;

    const edgeKey = getEdgeKey(from, to);


    if(hashGraph.get(edgeKey)?.selected){
        context.strokeStyle = "#feb226ff";
        context.fillStyle = "#feb226ff";
    }
    else{
        context.strokeStyle = "#769CD9";
        context.fillStyle = "#769CD9";
    }

    context.lineWidth = 8;
    context.beginPath();
    context.moveTo(iCoord.newX, iCoord.newY);
    context.lineTo(lineX, lineY);
    context.stroke();

    context.beginPath();
    context.moveTo(mainPointX, mainPointY);
    context.lineTo(
        mainPointX + headLength * Math.cos(mainAngle - Math.PI / 6),
        mainPointY + headLength * Math.sin(mainAngle - Math.PI / 6)
    );
    context.lineTo(
        mainPointX + headLength * Math.cos(mainAngle + Math.PI / 6),
        mainPointY + headLength * Math.sin(mainAngle + Math.PI / 6)
    );
    context.closePath();
    context.fill();

}*/