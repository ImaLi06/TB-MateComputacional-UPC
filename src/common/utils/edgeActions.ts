import type { ToolContext } from "../types/tool";
import { findShortestPath } from "./dijkstra";
import detectNodeCollision from "./helpers/detectNodeCollision";
import getCanvasCoord from "./helpers/getCanvasCoord";
import getEdgeKey from "./helpers/getEdgeKey";
import getPlaneCoord from "./helpers/getPlaneCoord";

export function activateEdgeBuilding(context: ToolContext){
    const {isDraggin, plane, e, setTempEdge, nodeList} = context;

    let nodeSelected = false;
    for(let i = 0; i < nodeList.length; i++){
        if(nodeList[i] == null) continue;
        const x = nodeList[i]!.x; const y = nodeList[i]!.y;
        if(
            detectNodeCollision({x:e.pageX, y: e.pageY}, nodeList[i]!, plane)
            && !nodeSelected
        ){
            setTempEdge({ix:x, iy: y, fx: x, fy: y});
            nodeSelected = true;
        }
    }
    if(nodeSelected)isDraggin.current = "edge";
    else isDraggin.current = null;
}

export function buildEdge(context: ToolContext){
    const {isDraggin, plane, e, tempEdge, setTempEdge} = context;
    if(isDraggin.current != "edge") return;

    const coord = getPlaneCoord(plane, {x: e.pageX, y: e.pageY});
    if(tempEdge) setTempEdge({...tempEdge, fx: coord.dx, fy: coord.dy})
}

export function deactivateEdgeBuilding(context: ToolContext){
    const {isDraggin, setTempEdge, nodeList, tempEdge, plane, graph, hashGraph, 
        pathLenght, fromTo, step, maxStep, setStep, setNPath
    } = context;
    if(tempEdge == null) return;

    isDraggin.current = null;

    let nodeSelected = false;
    let from = -1;
    let to = -1;
    let canvasCoord;
    for(let i = 0; i < nodeList.length; i++){
        if(nodeList[i] == null) continue;
        canvasCoord = getCanvasCoord(plane, {x: tempEdge.ix, y: tempEdge.iy});
        if(
            detectNodeCollision({x: canvasCoord.newX, y: canvasCoord.newY}, nodeList[i]!, plane)
            && !nodeSelected
        ){
            from = i;
            nodeSelected = true;
        }
    }

    nodeSelected = false;
    for(let i = 0; i < nodeList.length; i++){
        if(nodeList[i] == null) continue;
        canvasCoord = getCanvasCoord(plane, {x: tempEdge.fx, y: tempEdge.fy});
        if(
            detectNodeCollision({x: canvasCoord.newX,y: canvasCoord.newY}, nodeList[i]!, plane)
            && !nodeSelected && i != from
        ){
            to = i;
            nodeSelected = true;
        }
    }

    if(nodeSelected){
        graph.current[from]!.push(to);
        const edgeKey = getEdgeKey(from, to);
        const contEdgeKey = getEdgeKey(to, from);
        console.log(hashGraph.current.has(contEdgeKey), contEdgeKey);
        if(hashGraph.current.has(contEdgeKey)){
            hashGraph.current.set(contEdgeKey, {pA: to, pB: from, selected: false, undirected: true});
        } else{
            hashGraph.current.set(edgeKey, {pA: from, pB: to, selected: false, undirected: false});
        }
        findShortestPath(graph, nodeList, pathLenght, fromTo, hashGraph, false, step, setStep, maxStep, setNPath);
    }
    setTempEdge(null);
}