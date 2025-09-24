import type { Node } from "../types/node";
import transformCoor from "./getPlaneCoord";

export default function addNode(
    nodeList: Node[], 
    setNodeList: (t: Node[])=>void,
    x: number, 
    y: number
){
    const {dx, dy} = transformCoor(x, y);
    setNodeList([...nodeList, {x:dx, y:dy,r:10}]);
}