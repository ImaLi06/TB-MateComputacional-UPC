import type { Node } from "../types/node";
import type { Plane } from "../types/plane";
import getCanvasCoord from "./helpers/getCanvasCoord";

export default function deleteNode(
    nodeList: Node[],
    setNodeList: (t: Node[])=>void,
    e: React.MouseEvent<HTMLCanvasElement>,
    plane: Plane,
    setSelectedNode: (t: number) => void
){
    let deleted = false;
    setNodeList(
        nodeList.filter(node=>{
            const {newX, newY} = getCanvasCoord(plane, {x: node.x, y: node.y});
            deleted = (e.pageX > newX + node.r || newX - node.r > e.pageX) || 
            (e.pageY > newY + node.r || newY - node.r > e.pageY)
            if(deleted == false) setSelectedNode(-1);
            return deleted;
        })
    )
}