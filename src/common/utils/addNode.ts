import type { ToolContext } from "../types/tool";
import getPlaneCoord from "./helpers/getPlaneCoord";

export default function addNode(context: ToolContext){
    const {plane, e, graph, nodeList, setNodeList, setCntNodes, cntNodes} = context;
    if(e.button == 2) return;
    if(cntNodes == 16) return;

    const {dx, dy} = getPlaneCoord(plane, {x: e.pageX, y: e.pageY});
    const newNodeList = [...nodeList];
    for(let i = 0; i < nodeList.length; i++){
        if(nodeList[i] == null){
            graph.current[i] = [];
            newNodeList[i] = {x:dx, y:dy,r:10, label: null};
            setNodeList(newNodeList);
            return;
        }
    }

    graph.current.push([]);
    setNodeList([...nodeList, {x:dx, y:dy,r:10,label:null}]);
    setCntNodes(cntNodes+1);
}