import type { ToolContext } from "../types/tool";
import detectNodeCollision from "./helpers/detectNodeCollision";

export default function deleteNode(
    context: ToolContext
){
    const {setNodeList, nodeList, plane, setSelectedNode, e} = context
    let deleted = false;
    setNodeList(
        nodeList.map(node=>{
            if(node == null) return null;
            deleted = detectNodeCollision({x: e.pageX, y: e.pageY}, node, plane);
            if(deleted){
                setSelectedNode(-1);
                return null;
            }
            return node;
        })
    )
}