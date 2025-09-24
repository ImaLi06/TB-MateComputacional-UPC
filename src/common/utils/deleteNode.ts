import type { Node } from "../types/node";
import transformCoor from "./getPlaneCoord";

export default function deleteNode(
    nodeList: Node[],
    setNodeList: (t: Node[])=>void,
    x: number,
    y: number,
){
    const {dx, dy} = transformCoor(x, y);
    setNodeList(
        nodeList.filter(node=>
            (node.x < dx - node.r || node.x > dx + node.r) 
            || 
            (node.y < dy - node.r || node.y > dy + node.r)
        )
    )
}