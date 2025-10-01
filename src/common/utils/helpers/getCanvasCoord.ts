import { gridSize } from "../../constants/planeGrid";
import type { Plane } from "../../types/plane";

export default function getCanvasCoord(
    plane: Plane,
    coord: {x: number, y: number}
){
    const dx = coord.x - plane.x;
    const dy = plane.y - coord.y;

    const newX = (window.innerWidth/2) + plane.zoom*dx*gridSize;
    const newY = (window.innerHeight/2) + plane.zoom*dy*gridSize;

    return {newX: newX, newY: newY};
}