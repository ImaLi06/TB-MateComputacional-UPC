import { gridSize } from "../constants/planeGrid";
import type { Node } from "../types/node";
import type { Plane } from "../types/plane";
import getCanvasCoord from "./getCanvasCoord";

export function activateDrag(
    isDraggin: React.RefObject<boolean>,
    ePos: React.RefObject<{ x:number; y:number }>,
    e: React.MouseEvent<HTMLCanvasElement>,
    nodeList: Node[],
    setNodeList: (t: Node[]) => void,
    setSelectedNode: (t: number) => void,
    plane: Plane
){
    //ACTIVATE DRAG
    isDraggin.current = true;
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

    setNodeList(newNodeList);
}

export function deactivateDrag(
    isDraggin: React.RefObject<boolean>
){
    isDraggin.current = false;
}

export function moveCamera(
    isDraggin: React.RefObject<Boolean>,
    plane: Plane,
    setPlane: (t: Plane)=>void,
    e: React.MouseEvent<HTMLCanvasElement>,
    ePos: React.RefObject<{ x: number; y: number }>
){
    if(!isDraggin.current) return;

    const dx = ePos.current.x - e.pageX;
    const dy = e.pageY - ePos.current.y;

    const newX = plane.x + (dx/plane.zoom)/gridSize;
    const newY = plane.y + (dy/plane.zoom)/gridSize;

    setPlane({...plane, x: newX, y: newY})
    ePos.current = {x: e.pageX, y: e.pageY};
}