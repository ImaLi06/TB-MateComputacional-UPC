import type { ToolContext } from "../types/tool";
import getPlaneCoord from "./helpers/getPlaneCoord";

export default function addNode(context: ToolContext){
    const {plane, e, graph, nodeList, setNodeList} = context;
    if(e.button == 2) return;

    const {dx, dy} = getPlaneCoord(plane, {x: e.pageX, y: e.pageY});
    graph.current.push([]);
    setNodeList([...nodeList, {x:dx, y:dy,r:10}]);
}