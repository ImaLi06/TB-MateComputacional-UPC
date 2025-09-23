import type { Plane } from "../../types/plane";

export default function drawAxes(
    context: CanvasRenderingContext2D,
    plane: Plane
){  
    context.beginPath();
    context.moveTo(0, (window.innerHeight / 2) + 0.5 + plane.y);
    context.lineTo(window.innerWidth, (window.innerHeight / 2) + 0.5 + plane.y);
    context.strokeStyle = "black";
    context.lineWidth = 0.8;
    context.stroke();

    context.beginPath();
    context.moveTo((window.innerWidth/2) + 0.5 + plane.x, 0);
    context.lineTo((window.innerWidth/2) + 0.5 + plane.x, window.innerHeight);
    context.strokeStyle = "black";
    context.lineWidth = 0.8;
    context.stroke();
}