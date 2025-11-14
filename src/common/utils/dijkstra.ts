import type { Edge } from "../types/edge";
import type { Node, NodeList } from "../types/node";
import { Queue } from "../types/queue";
import getEdgeKey from "./helpers/getEdgeKey";

export function findShortestPath(
    graph: React.RefObject<Array<number[]|null>>,
    nodeList: NodeList,
    pathLength: React.RefObject<number|null>,
    fromTo: {from: number|null, to: number|null},
    hashGraph: React.RefObject<Map<string, Edge|null>>
){
    if(fromTo.from == null || fromTo.to == null){
        pathLength.current = null;
        return;
    }
    const nNodes = graph.current.length;
    if(nNodes < 8) return;

    const queue = new Queue<[number, number]>()
    const adjList = getAdjacencyList(graph.current, nodeList);
    const path = Array<number>(nNodes).fill(-1);
    const dist = Array<number>(nNodes).fill(-1);

    queue.enqueue([0, fromTo.from]);
    dist[fromTo.from] = 0;

    let edgeKey = "";
    let contEdgeKey = "";
    let auxEdge: Edge;

    //RESETEA VALORES
    for(let i = 0; i < graph.current.length; i++){
        if(graph.current[i] == null) continue;
        for(let j = 0; j < graph.current[i]!.length; j++){
            edgeKey = getEdgeKey(i, graph.current[i]![j]);
            if(!hashGraph.current.has(edgeKey)) continue;
            auxEdge = hashGraph.current.get(edgeKey)!;
            hashGraph.current.set(edgeKey, {...auxEdge, selected: false});
        }
    }

    for(let i = 0; i < nodeList.length; i++){
        if(nodeList[i] != null) nodeList[i]!.label = null;
    }
    //
    let iteration = 1;
    while(!queue.isEmpty()){
        const cPair = queue.dequeue()!;

        for(const [ind, val] of adjList[cPair[1]]){
            if(dist[ind] > dist[cPair[1]]+val || dist[ind] == -1){
                dist[ind] = dist[cPair[1]]+val;
                path[ind] = cPair[1];
                queue.enqueue([dist[ind], ind]);

                nodeList[ind]!.label = `[${Number(path[ind]+1)}, ${Math.round(dist[ind]*100)/100}] (${iteration})`;
            }
        }

        iteration++;
    }

    let rInd = fromTo.to;
    while(rInd != fromTo.from && path[rInd] != -1){
        edgeKey = getEdgeKey(path[rInd], rInd);
        contEdgeKey = getEdgeKey(rInd, path[rInd]);

        if(!hashGraph.current.has(edgeKey)){
            auxEdge = hashGraph.current.get(contEdgeKey)!;
            hashGraph.current.set(contEdgeKey, {...auxEdge, selected: true});
        } else{
            auxEdge = hashGraph.current.get(edgeKey)!;
            hashGraph.current.set(edgeKey, {...auxEdge, selected: true});
        }
        
        rInd = path[rInd];
    }

    if(rInd == fromTo.from){
        pathLength.current = Math.round(dist[fromTo.to]*100)/100
        nodeList[rInd]!.label = "[0,-]";
    }
    else {
        pathLength.current = null
    }
}

function getAdjacencyList(
    graph: Array<number[]|null>,
    nodeList: NodeList,
){
    const adjList = Array<Array<[number, number]>>();
    function getDistance(a: Node, b: Node): number{
        return Math.sqrt((a.x - b.x)*(a.x - b.x)+(a.y - b.y)*(a.y - b.y));
    }

    for(let i = 0; i < graph.length; i++){
        adjList.push(Array<[number, number]>());

        const node = nodeList[i];
        const g = graph[i];
        if(node == null || g == null) continue;

        for(let j = 0; j < g.length; j++){
            const dest = nodeList[g[j]];
            if(dest == null) continue;
            adjList[i].push([g[j], getDistance(node, dest)])
        }
    }

    return adjList;
}