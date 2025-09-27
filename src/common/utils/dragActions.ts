import { gridSize } from "../constants/planeGrid";
import type { Node } from "../types/node";
import type { Plane } from "../types/plane";
import getCanvasCoord from "./getCanvasCoord";

export function activateDrag(
    isDraggin: React.RefObject<"node"|"plane"|null>,
    ePos: React.RefObject<{ x:number; y:number }>,
    e: React.MouseEvent<HTMLCanvasElement>,
    nodeList: Node[],
    setNodeList: (t: Node[]) => void,
    setSelectedNode: (t: number) => void,
    plane: Plane
){
    //ACTIVATE DRAG DEFAULT: PLANE
    isDraggin.current = "plane";
    ePos.current = { x:e.pageX, y:e.pageY };

    //SELECT NODE
    let nodeSelected = false;
    const newNodeList = nodeList.map((val: Node, ind: number)=>{
        const x = val.x; const y = val.y;
        const valCanvas = getCanvasCoord(plane, {x: x, y: y})
        if(
            valCanvas.newX + val.r >= ePos.current.x && valCanvas.newX - val.r <= ePos.current.x &&
            valCanvas.newY + val.r >= ePos.current.y && valCanvas.newY - val.r <= ePos.current.y 
            && !nodeSelected
        ){
            nodeSelected = true;
            setSelectedNode(ind);
            return {...val, selected: true};
        } else return {...val, selected: false}
    })


    if(nodeSelected == false)setSelectedNode(-1);
    else isDraggin.current = "node";
    setNodeList(newNodeList);
}

export function desactivateDrag(
    isDraggin: React.RefObject<"node"|"plane"|null>
){
    isDraggin.current = null;
}

export function moveCameraOrNode(
    isDraggin: React.RefObject<"node"|"plane"|null>,
    plane: Plane,
    setPlane: (t: Plane)=>void,
    e: React.MouseEvent<HTMLCanvasElement>,
    ePos: React.RefObject<{ x: number; y: number }>,
    nodeList: Node[],
    setNodeList: (t: Node[]) => void,
    selectedNode: number
){
    if(!isDraggin.current) return;

    const dx = ePos.current.x - e.pageX;
    const dy = e.pageY - ePos.current.y;
    const ind = selectedNode;
    const updateNodeList = (newX : number, newY: number) => {
        return nodeList.map((val: Node, index: number)=>{
            if(index == ind) return {...val, x: newX, y: newY};
            else return val;
        })
    }

    if(isDraggin.current == "node"){
        const newX = nodeList[ind].x - (dx/plane.zoom)/gridSize;
        const newY = nodeList[ind].y - (dy/plane.zoom)/gridSize;
        setNodeList(updateNodeList(newX, newY));
    } else{ //MOVE PLANE
        const newX = plane.x + (dx/plane.zoom)/gridSize;
        const newY = plane.y + (dy/plane.zoom)/gridSize;
        setPlane({...plane, x: newX, y: newY})
    }
    ePos.current = {x: e.pageX, y: e.pageY};
}