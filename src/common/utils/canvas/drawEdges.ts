import type { Edge } from "../../types/edge";
import type { NodeList } from "../../types/node";
import type { Plane } from "../../types/plane";
import getCanvasCoord from "../helpers/getCanvasCoord";
import getEdgeKey from "../helpers/getEdgeKey";

export default function drawEdges(
    graph: React.RefObject<Array<number[]|null>>,
    context: CanvasRenderingContext2D,
    nodeList: NodeList,
    plane: Plane,
    hashGraph: Map<String, Edge|null>
){
    for(let ind = 0; ind < graph.current.length; ind++){
        const g = graph.current[ind];
        if(g == null) continue;
        for(const dest of g){
            drawEdge(context, plane, ind, dest, nodeList, hashGraph);
        }
    }
}

function drawEdge(
    context: CanvasRenderingContext2D,
    plane: Plane,
    from: number,
    to: number,
    nodeList: NodeList,
    hashGraph: Map<String, Edge|null>
){
    const iCoord = getCanvasCoord(plane, {x: nodeList[from]!.x, y: nodeList[from]!.y});
    const fCoord = getCanvasCoord(plane, {x: nodeList[to]!.x, y: nodeList[to]!.y});
    const headLength = 18;
    const r = nodeList[from]!.r

    const xDistance = iCoord.newX - fCoord.newX;
    const yDistance = iCoord.newY - fCoord.newY;

    const mainAngle = Math.atan2(yDistance, xDistance);
    const triYDistance = r * Math.sin(mainAngle);
    const triXDistance = r * Math.cos(mainAngle);

    //Final
    const mainPointX = fCoord.newX + triXDistance;
    const mainPointY = fCoord.newY + triYDistance;
    //Inicio
    const mMainPointX = iCoord.newX - triXDistance;
    const mMainPointY = iCoord.newY - triYDistance;

    const len = Math.sqrt(xDistance*xDistance + yDistance*yDistance);
    const unitX = xDistance / len;
    const unitY = yDistance / len;

    //Final
    const lineX = fCoord.newX + unitX * headLength;
    const lineY = fCoord.newY + unitY * headLength;
    //Inicio
    const mLineX = iCoord.newX - unitX * headLength;
    const mLineY = iCoord.newY - unitY * headLength;

    const edgeKey = getEdgeKey(from, to);
    if(!hashGraph.has(edgeKey)) return;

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

    const edgeUndirected = hashGraph.get(edgeKey)?.undirected;
    if(edgeUndirected){
        context.moveTo(mLineX, mLineY);
    } else{
        context.moveTo(iCoord.newX, iCoord.newY);
    }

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

    if(edgeUndirected){
        context.beginPath();
        context.moveTo(mMainPointX, mMainPointY);
        context.lineTo(
            mMainPointX - headLength * Math.cos(mainAngle - Math.PI / 6),
            mMainPointY - headLength * Math.sin(mainAngle - Math.PI / 6)
        );
        context.lineTo(
            mMainPointX - headLength * Math.cos(mainAngle + Math.PI / 6),
            mMainPointY - headLength * Math.sin(mainAngle + Math.PI / 6)
        );
        context.closePath();
        context.fill();
    }

    const xFrom = nodeList[from]!.x, yFrom = nodeList[from]!.y;
    const xTo = nodeList[to]!.x, yTo = nodeList[to]!.y;
    const planDistance = Math.sqrt((xFrom - xTo)*(xFrom - xTo) + (yFrom - yTo)*(yFrom - yTo));
    context.textAlign = "center";
    context.textBaseline = "middle"
    context.fillStyle = "black";
    context.fillText(`${Math.round(planDistance*100)/100}`, iCoord.newX - (xDistance/2), iCoord.newY - (yDistance/2));
    context.textBaseline = "alphabetic"
}