import type { Node } from "../types/node";
import type { Plane } from "../types/plane";
import getPlaneCoord from "./getPlaneCoord";

export default function addNode(
    nodeList: Node[], 
    setNodeList: (t: Node[])=>void,
    e: React.MouseEvent<HTMLCanvasElement>,
    plane: Plane
){
    const {dx, dy} = getPlaneCoord(plane, {x: e.pageX, y: e.pageY});
    setNodeList([...nodeList, {x:dx, y:dy,r:10,selected:false}]);
}