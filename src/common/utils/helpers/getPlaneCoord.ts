import { gridSize } from "../../constants/planeGrid";
import type { Plane } from "../../types/plane";

export default function getPlaneCoord(
    plane: Plane,
    coord: {x: number, y: number}
){
    const dx = plane.x + ((coord.x - (window.innerWidth/2))/gridSize)/plane.zoom;
    const dy = plane.y + (((window.innerHeight/2) - coord.y)/gridSize)/plane.zoom;
    return {dx, dy};
}