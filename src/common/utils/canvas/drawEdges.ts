import type { Edge } from "../../types/edge";
import type { Node } from "../../types/node";
import type { Plane } from "../../types/plane";
import getCanvasCoord from "../helpers/getCanvasCoord";
import getEdgeKey from "../helpers/getEdgeKey";

export default function drawEdges(
    graph: React.RefObject<number[][]>,
    context: CanvasRenderingContext2D,
    nodeList: Node[],
    plane: Plane,
    hashGraph: Map<String, Edge|null>
){
    for(let ind = 0; ind < graph.current.length; ind++){
        for(const dest of graph.current[ind]){
            drawEdge(context, plane, ind, dest, nodeList, hashGraph);
        }
    }
}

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
    const headLength = 15;
    const r = nodeList[0].r

    const xDistance = iCoord.newX - fCoord.newX;
    const yDistance = iCoord.newY - fCoord.newY;

    const mainAngle = Math.atan2(yDistance, xDistance);
    const triYDistance = r * Math.sin(mainAngle);
    const triXDistance = r * Math.cos(mainAngle);

    const mainPointX = fCoord.newX + triXDistance;
    const mainPointY = fCoord.newY + triYDistance;

    const edgeKey = getEdgeKey(from, to);

    if(hashGraph.get(edgeKey)?.selected){
        context.strokeStyle = "#feb226ff";
        context.fillStyle = "#feb226ff";
    }
    else{
        context.strokeStyle = "#769CD9";
        context.fillStyle = "#769CD9";
    }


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
}