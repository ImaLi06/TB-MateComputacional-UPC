import type { Plane } from "../../types/plane";
import getCanvasCoord from "../helpers/getCanvasCoord";
import getPlaneCoord from "../helpers/getPlaneCoord";

export default function drawCoorNumbers(
    context: CanvasRenderingContext2D,
    plane: Plane
){
    drawNumberSequence(context, plane, 1, 0, "x-axis");
    drawNumberSequence(context, plane, -1, 0, "x-axis");
    drawNumberSequence(context, plane, 0, 1, "y-axis");
    drawNumberSequence(context, plane, 0, -1, "y-axis");
}

const steps = [1, 2, 5];

function drawNumberSequence(
    context: CanvasRenderingContext2D,
    plane: Plane,
    dx: 1|0|-1,
    dy: 1|0|-1,
    axis: "y-axis"|"x-axis"
){
    const getStep = () => { 
        const pow10 = Math.floor(Math.log10(plane.zoom)); 
        const base = plane.zoom / Math.pow(10, pow10); 
        const idx = base < 2 ? 0 : base < 5 ? 1 : 2; 
        return steps[idx]*Math.pow(10, pow10); 
    }
    const clean = (num: number) => {
        const factor = Math.pow(10, 10);
        return Math.round(num * factor) / factor;
    }

    const difX = dx/getStep();
    const difY = dy/getStep();

    const getXBeginning = () => {
        switch(dx){
            case 0:
                return difX;
            case 1:
                const canvasCero = getPlaneCoord(plane, {x: 0, y: 0}).dx;
                return Math.max(difX, Math.ceil(canvasCero/difX)*difX);
            case -1:
                const canvasEnd = getPlaneCoord(plane, {x: window.innerWidth, y: 0}).dx;
                return Math.min(difX, Math.ceil(canvasEnd/difX)*difX);
        }
    }
    const getYBeginning = () => {
        switch(dy){
            case 0:
                return difY;
            case 1:
                const canvasEnd = getPlaneCoord(plane, {x: 0, y: window.innerHeight}).dy;
                return Math.max(difY, Math.ceil(canvasEnd/difY)*difY);
            case -1:
                const canvasCero = getPlaneCoord(plane, {x: 0, y: 0}).dy;
                return Math.min(difY, Math.ceil(canvasCero/difY)*difY);
        }
    }

    let x = getXBeginning();
    let y = getYBeginning();
    let canvasCoord = getCanvasCoord(plane, {x: x, y: y});
    while(
        canvasCoord.newX >= 0 && canvasCoord.newX <= window.innerWidth &&
        canvasCoord.newY >= 0 && canvasCoord.newY <= window.innerHeight
    ){
        drawNumber(axis == "y-axis" ? `${y}`: `${x}`, context, canvasCoord.newX, canvasCoord.newY, axis);
        x += difX; y += difY;
        x = clean(x); y = clean(y);
        canvasCoord = getCanvasCoord(plane, {x: x, y: y});
    }
}

function drawNumber(
    value: string, 
    context: CanvasRenderingContext2D,
    x: number,
    y: number, 
    axis: "y-axis"|"x-axis"
){
    let textAlign: CanvasTextAlign = "left";
    if(axis == "x-axis") textAlign = "center"
    context.font = "10px Arial";
    context.textAlign = textAlign;
    context.fillText(
        value,
        x + (axis == "y-axis"?6:0), 
        y + (axis == "x-axis"?-4:0)
    );
}