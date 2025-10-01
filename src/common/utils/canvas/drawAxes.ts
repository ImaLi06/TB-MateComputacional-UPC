import type { Plane } from "../../types/plane";
import getCanvasCoord from "../helpers/getCanvasCoord";

export default function drawAxes(
    context: CanvasRenderingContext2D,
    plane: Plane
){  
    const {newX, newY} = getCanvasCoord(plane, {x: 0, y: 0});

    //X-axis
    if(newY+0.5 >= -1 && newY+0.5 <= window.innerHeight + 1){
        context.beginPath();
        context.moveTo(0, Math.floor(newY)+0.5);
        context.lineTo(window.innerWidth, Math.floor(newY)+0.5);
        context.strokeStyle = "black";
        context.lineWidth = 1;
        context.stroke();
    }

    //Y-axis
    if(newX >= -1 && newX <= window.innerWidth + 1){
        context.beginPath();
        context.moveTo(Math.floor(newX)+0.5, 0);
        context.lineTo(Math.floor(newX)+0.5, window.innerHeight);
        context.strokeStyle = "black";
        context.lineWidth = 1;
        context.stroke();
    }
}