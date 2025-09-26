import type { Node } from "../types/node";
import type { Plane } from "../types/plane";
import getCanvasCoord from "./getCanvasCoord";

export default function deleteNode(
    nodeList: Node[],
    setNodeList: (t: Node[])=>void,
    e: React.MouseEvent<HTMLCanvasElement>,
    plane: Plane
){
    setNodeList(
        nodeList.filter(node=>{
            const {newX, newY} = getCanvasCoord(plane, {x: node.x, y: node.y});
            return (e.pageX > newX + node.r || newX - node.r > e.pageX) || 
            (e.pageY > newY + node.r || newY - node.r > e.pageY)
        })
    )
}