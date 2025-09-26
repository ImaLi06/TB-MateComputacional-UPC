import type { Node } from "../types/node";
import type { Plane } from "../types/plane";
import getPlaneCoord from "./getPlaneCoord";

export default function deleteNode(
    nodeList: Node[],
    setNodeList: (t: Node[])=>void,
    e: React.MouseEvent<HTMLCanvasElement>,
    plane: Plane
){
    const {dx, dy} = getPlaneCoord(plane, {x: e.pageX, y: e.pageY});
    setNodeList(
        nodeList.filter(node=>
            (node.x < dx - node.r || node.x > dx + node.r) 
            || 
            (node.y < dy - node.r || node.y > dy + node.r)
        )
    )
}