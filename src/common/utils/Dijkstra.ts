import type { Edge } from "../types/edge";
import type { Node } from "../types/node";
import { PriorityQueue } from "../types/priorityQueue";
import getEdgeKey from "./helpers/getEdgeKey";

export function findShortestPath(
    graph: React.RefObject<number[][]>,
    nodeList: Node[],
    pathLength: number|null,
    setPathLength: (t: number|null)=>void,
    fromTo: {from: number|null, to: number|null},
    hashGraph: React.RefObject<Map<string, Edge|null>>
){
    if(fromTo.from == null || fromTo.to == null) return;
    const nNodes = graph.current.length;

    const queue = new PriorityQueue<[number, number]>()
    const adjList = getAdjacencyList(graph.current, nodeList);
    const path = Array<number>(nNodes).fill(-1);;
    const dist = Array<number>(nNodes).fill(Number.MAX_SAFE_INTEGER);

    queue.push(0, [0, fromTo.from]);
    dist[fromTo.from] = 0;

    let edgeKey = "";
    while(!queue.isEmpty()){
        const cPair = queue.pop();

        for(const [ind, val] of adjList[cPair[1]]){
            edgeKey = getEdgeKey(cPair[1], ind);
            hashGraph.current.set(edgeKey, {pA: cPair[1], pB: ind, undirected: false, selected: false});
            if(dist[ind] > dist[cPair[1]]+val){
                dist[ind] = dist[cPair[1]]+val;
                path[ind] = cPair[1];
                queue.push(dist[ind], [dist[ind], ind]);
            }
        }
    }

    let rInd = fromTo.to;
    while(rInd != fromTo.from && path[rInd] != -1){
        edgeKey = getEdgeKey(path[rInd], rInd);
        hashGraph.current.set(edgeKey, {pA: rInd, pB: rInd, undirected: false, selected: true});
        rInd = path[rInd];
    }
    if(rInd != fromTo.from){
        if(pathLength == null) return;
        setPathLength(null);
    }
    else{
        if(pathLength == Math.round(dist[fromTo.to]*100)/100) return;
        setPathLength(Math.round(dist[fromTo.to]*100)/100);
    }
}

function getAdjacencyList(
    graph: number[][],
    nodeList: Node[],
){
    const adjList = Array<Array<[number, number]>>();
    function getDistance(a: Node, b: Node): number{
        return Math.sqrt((a.x - b.x)*(a.x - b.x)+(a.y - b.y)*(a.y - b.y));
    }

    for(let i = 0; i < graph.length; i++){
        adjList.push(Array<[number, number]>());
        for(let j = 0; j < graph[i].length; j++){
            adjList[i].push([graph[i][j], getDistance(nodeList[i], nodeList[graph[i][j]])])
        }
    }

    return adjList;
}