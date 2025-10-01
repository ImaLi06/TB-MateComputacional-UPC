import type { Node } from "../../types/node";
import type { Plane } from "../../types/plane";
import getCanvasCoord from "./getCanvasCoord";

export default function detectNodeCollision<T extends {x: number, y: number}>(e: T, node: Node, plane: Plane){
    const valCanvas = getCanvasCoord(plane, {x: node.x, y: node.y});
    return valCanvas.newX + node.r >= e.x && valCanvas.newX - node.r <= e.x &&
    valCanvas.newY + node.r >= e.y && valCanvas.newY - node.r <= e.y  
}