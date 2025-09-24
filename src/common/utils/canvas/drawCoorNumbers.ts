import type { Plane } from "../../types/plane";
import getCanvasCoord from "../getCanvasCoord";

export default function drawCoorNumbers(
    context: CanvasRenderingContext2D,
    plane: Plane
){
    let coorX = 0;
    let coorY = 0;
    let canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    while(canvasCoord.newX <= window.innerWidth){
        drawNumber(`${coorX}`, context, canvasCoord.newX, canvasCoord.newY);
        coorX+=100;
        canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    }

    coorX = -100;
    canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    while(canvasCoord.newX >= 0){
        drawNumber(`${coorX}`, context, canvasCoord.newX, canvasCoord.newY);
        coorX-=100;
        canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    }

    coorY = 100;
    coorX = 0;
    canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    while(canvasCoord.newY >= 0){
        drawNumber(`${coorY}`, context, canvasCoord.newX, canvasCoord.newY);
        coorY+=100;
        canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    }

    coorY = -100;
    canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    while(canvasCoord.newY <= window.innerHeight){
        drawNumber(`${coorY}`, context, canvasCoord.newX, canvasCoord.newY);
        coorY-=100;
        canvasCoord = getCanvasCoord(plane, {x: coorX, y: coorY});
    }
}

function drawNumber(
    value: string, 
    context: CanvasRenderingContext2D,
    x: number,
    y: number
){
    context.font = "10px serif";
    context.fillText(value, x, y);
}