import { gridSize } from "../constants/planeGrid";
import type { Plane } from "../types/plane";

export function activateDrag(
    isDraggin: React.RefObject<boolean>,
    ePos: React.RefObject<{ x: number; y: number }>,
    e: React.MouseEvent<HTMLCanvasElement>
){
    isDraggin.current = true;
    ePos.current = {x: e.pageX, y: e.pageY};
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