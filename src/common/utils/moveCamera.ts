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

    const dx = e.pageX - ePos.current.x;
    const dy = e.pageY - ePos.current.y;

    setPlane({...plane, x: plane.x + dx, y: plane.y + dy})
    ePos.current = {x: e.pageX, y: e.pageY};
}