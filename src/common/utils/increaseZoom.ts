import type { Plane } from "../types/plane";

export function increaseZoom(
    e: React.WheelEvent<HTMLCanvasElement>,
    plane: Plane,
    setPlane: (t: Plane)=>void
){
    let newZoom = plane.zoom;

    if(e.deltaY > 0){
        newZoom /= 1.03;
    } else{
        newZoom *= 1.03;
    }

    setPlane({...plane, zoom: newZoom})
}