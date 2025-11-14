import { gridSize } from "../constants/planeGrid";
import type { Node } from "../types/node";
import type { ToolContext } from "../types/tool";
import { findShortestPath } from "./dijkstra";
import getCanvasCoord from "./helpers/getCanvasCoord";
import getPlaneCoord from "./helpers/getPlaneCoord";

export function activateDrag(context: ToolContext){
    const {isDraggin, ePos, e, nodeList, plane, setSelectedNode} = context

    //ACTIVATE DRAG DEFAULT: PLANE
    isDraggin.current = "plane";
    ePos.current = { x:e.pageX, y:e.pageY };

    //SELECT NODE
    let nodeSelected = false;
    for(let i = nodeList.length-1; i >= 0; i--){
        if(nodeList[i] == null) continue;
        const x = nodeList[i]!.x; const y = nodeList[i]!.y;
        const valCanvas = getCanvasCoord(plane, {x: x, y: y})
        if(
            valCanvas.newX + nodeList[i]!.r >= ePos.current.x && valCanvas.newX - nodeList[i]!.r <= ePos.current.x &&
            valCanvas.newY + nodeList[i]!.r >= ePos.current.y && valCanvas.newY - nodeList[i]!.r <= ePos.current.y 
            && !nodeSelected
        ){
            nodeSelected = true;
            setSelectedNode(i);
        }
    }

    if(nodeSelected == false)setSelectedNode(-1);
    else isDraggin.current = "node";
}

export function deactivateDrag(context: ToolContext){
    const {isDraggin} = context;

    isDraggin.current = null;
}

export function moveCameraOrNode(context: ToolContext){
    const {isDraggin, e, ePos, selectedNode, nodeList, plane, setNodeList, setPlane, 
        hashGraph, graph, pathLenght, fromTo, step, maxStep, setStep, setNPath
    } = context;

    if(isDraggin.current == null) return;

    const dx = ePos.current.x - e.pageX;
    const dy = e.pageY - ePos.current.y;
    const ind = selectedNode;
    const updateNodeList = (newX : number, newY: number) => {
        const newNodeList = nodeList.map((val: Node|null, index: number)=>{
            if(index == ind) return {...val!, x: newX, y: newY};
            else return val!;
        })

        findShortestPath(graph, newNodeList, pathLenght, fromTo, hashGraph, false, step, setStep, maxStep, setNPath);

        return newNodeList
    }

    if(isDraggin.current == "node"){
        const mousePlaneCoord = getPlaneCoord(plane, {x: e.pageX, y: e.pageY});
        setNodeList(updateNodeList(mousePlaneCoord.dx, mousePlaneCoord.dy));
    } else{ //MOVE PLANE
        const newX = plane.x + (dx/plane.zoom)/gridSize;
        const newY = plane.y + (dy/plane.zoom)/gridSize;
        setPlane({...plane, x: newX, y: newY})
    }
    ePos.current = {x: e.pageX, y: e.pageY};
}