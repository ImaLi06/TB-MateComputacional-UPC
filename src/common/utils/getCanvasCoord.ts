import type { Plane } from "../types/plane";

export default function getCanvasCoord(
    plane: Plane,
    coord: {x: number, y: number}
){
    const dx = coord.x - plane.x;
    const dy = plane.y - coord.y;

    const newX = (window.innerWidth/2) + plane.zoom*dx;
    const newY = (window.innerHeight/2) + plane.zoom*dy;

    return {newX: newX, newY: newY};
}