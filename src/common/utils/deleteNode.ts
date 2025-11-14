import type { Edge } from "../types/edge";
import type { ToolContext } from "../types/tool";
import { findShortestPath } from "./dijkstra";
import detectNodeCollision from "./helpers/detectNodeCollision";
import getEdgeKey from "./helpers/getEdgeKey";

export default function deleteNode(
    context: ToolContext
){
    const {setNodeList, nodeList, plane, setSelectedNode, e, selectedNode, graph, hashGraph, fromTo, setFromTo,
        pathLenght, step, maxStep, setStep, setNPath
    } = context;

    let deleted = false;
    let newFrom = fromTo.from;
    let newTo = fromTo.to;

    const newNodeList = nodeList.map((node, ind)=>{
        if(node == null) return null;
        deleted = detectNodeCollision({x: e.pageX, y: e.pageY}, node, plane);
        if(deleted){
            if(ind == selectedNode)setSelectedNode(-1);
            if(fromTo.from == ind) newFrom = null;
            if(fromTo.to == ind) newTo = null;
            deleteEdges(hashGraph, graph, ind);
            return null;
        }
        return node;
    })

    findShortestPath(graph, newNodeList, pathLenght, {from: newFrom, to: newTo}, 
        hashGraph, false, step, setStep, maxStep, setNPath
    );

    setNodeList(newNodeList);
    setFromTo({from: newFrom, to: newTo});
}

function deleteEdges(
    hashGraph: React.RefObject<Map<string, Edge|null>>,
    graph: React.RefObject<Array<number[]|null>>,
    ind: number
){
    for(let i = 0; i < graph.current[ind]!.length; i++){
        const key = getEdgeKey(ind, graph.current[ind]![i]);
        hashGraph.current.set(key, null);
    }
    graph.current[ind] = null;

    for(let i = 0; i < graph.current.length; i++){
        if(graph.current[i] == null) continue;
        for(let j = 0; j < graph.current[i]!.length; j++){
            if(graph.current[i]![j] != ind) continue;
            const key = getEdgeKey(i, ind);
            hashGraph.current.set(key, null);
            graph.current[i] = graph.current[i]!.filter(node => node != ind);
        }
    }

}