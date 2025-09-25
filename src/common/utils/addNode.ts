import type { Node } from "../types/node";
import type { Plane } from "../types/plane";
import getPlaneCoord from "./getPlaneCoord";

export default function addNode(
    nodeList: Node[], 
    setNodeList: (t: Node[])=>void,
    x: number, 
    y: number,
    plane: Plane
){
    const {dx, dy} = getPlaneCoord(plane, {x: x, y: y});
    setNodeList([...nodeList, {x:dx, y:dy,r:10}]);
}