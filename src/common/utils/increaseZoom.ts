import type { Plane } from "../types/plane";

export function increaseZoom(
    e: React.WheelEvent<HTMLCanvasElement>,
    plane: Plane,
    setPlane: (t: Plane)=>void
){
    let newZoom = plane.zoom

    if(e.ctrlKey){
        if(e.deltaY > 0){
            newZoom /= 1.1;
        } else{
            newZoom *= 1.1;
        }
    } else{
        if(e.deltaY > 0){
            newZoom *= 1.1;
        } else{
            newZoom /= 1.1;
        }
    }
    setPlane({...plane, zoom: newZoom})
    console.log(plane);
}