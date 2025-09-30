import type { ToolContext } from "../types/tool";
import getCanvasCoord from "./getCanvasCoord";
import getPlaneCoord from "./getPlaneCoord";

export function activateEdgeBuilding(context: ToolContext){
    const {isDraggin, plane, e, setTempEdge, nodeList} = context;

    let nodeSelected = false;
    for(let i = 0; i < nodeList.length; i++){
        const x = nodeList[i].x; const y = nodeList[i].y;
        const valCanvas = getCanvasCoord(plane, {x: x, y: y})
        if(
            valCanvas.newX + nodeList[i].r >= e.pageX && valCanvas.newX - nodeList[i].r <= e.pageX &&
            valCanvas.newY + nodeList[i].r >= e.pageY && valCanvas.newY - nodeList[i].r <= e.pageY 
            && !nodeSelected
        ){
            const coord = getPlaneCoord(plane, {x: e.pageX, y: e.pageY})
            setTempEdge({ix: coord.dx, iy: coord.dy, fx: coord.dx, fy: coord.dy});
            nodeSelected = true;
        }
    }

    if(nodeSelected)isDraggin.current = "edge";
    else isDraggin.current = null;
}

export function buildEdge(context: ToolContext){
    const {isDraggin, plane, e, tempEdge, setTempEdge} = context;

    if(!isDraggin) return;
    const coord = getPlaneCoord(plane, {x: e.pageX, y: e.pageY});
    setTempEdge({...tempEdge, fx: coord.dx, fy: coord.dy})
}

export function deactivateEdgeBuilding(context: ToolContext){
    const {isDraggin, setTempEdge} = context

    isDraggin.current = null;
    setTempEdge(null);
}