import type { Plane } from "../types/plane";

export function increaseZoom(
    e: React.WheelEvent<HTMLCanvasElement>,
    plane: Plane,
    setPlane: (t: Plane)=>void
){
    let newZoom = plane.zoom

    if(e.deltaY > 0){
        newZoom /= 1.05;
    } else{
        newZoom *= 1.05;
    }

    setPlane({...plane, zoom: newZoom})
}