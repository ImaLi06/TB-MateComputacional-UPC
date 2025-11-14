import type { Edge } from "../types/edge";
import type { Node, NodeList } from "../types/node";
import { Queue } from "../types/queue";
import getEdgeKey from "./helpers/getEdgeKey";

export function findShortestPath(
    graph: React.RefObject<Array<number[]|null>>,
    nodeList: NodeList,
    pathLength: React.RefObject<number|null>,
    fromTo: {from: number|null, to: number|null},
    hashGraph: React.RefObject<Map<string, Edge|null>>,
    steps: boolean,
    cStep: number,
    setStep: (t: number)=>void,
    maxStep:  React.RefObject<number>,
    setNPaths: (t: number)=>void
){
    if(fromTo.from == null || fromTo.to == null){
        pathLength.current = null;
        return;
    }
    const nNodes = graph.current.length;
    if(nNodes < 8) return;

    const queue = new Queue<[number, number]>()
    const adjList = getAdjacencyList(graph.current, nodeList);
    const path: number[][] = Array.from({ length: nNodes }, () => []);
    const dist = Array<number>(nNodes).fill(Number.MAX_SAFE_INTEGER);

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
        if(nodeList[i] != null) nodeList[i]!.label = "";
    }
    //
    let iteration = 1;
    while(!queue.isEmpty()){
        const cPair = queue.dequeue()!;

        for(const [ind, val] of adjList[cPair[1]]){
            if(dist[ind] >= dist[cPair[1]]+val){

                if(dist[ind] == dist[cPair[1]]+val){
                    path[ind].push(Number(cPair[1]));
                } else{
                    path[ind] = [Number(cPair[1])];
                    nodeList[ind]!.label = "";
                }

                dist[ind] = dist[cPair[1]]+val;

                queue.enqueue([dist[ind], ind]);

                nodeList[ind]!.label += `[${Number(path[ind][path[ind].length-1]+1)}, ${Math.round(dist[ind]*100)/100}] (${iteration}) `;
            }
        }

        if(steps && iteration == cStep && iteration < maxStep.current) return;
        iteration++;
    }

    if(!steps){
        maxStep.current = iteration-1;
        setStep(maxStep.current);
    }

    const aux = new Queue<number>();
    let completePath = false;
    aux.enqueue(fromTo.to);
    let auxNPath = 1;
    const vis = Array<boolean>(nNodes).fill(false);
    while(!aux.isEmpty()){
        const cNode = aux.dequeue()!;
        if(cNode != fromTo.from && !vis[cNode]){
            const uniqueCount = new Set(path[cNode]).size;
            auxNPath *= uniqueCount
            vis[cNode] = true;
        }
        if(cNode == fromTo.from) completePath = true;
        for(let i = 0; i < path[cNode].length; i++){
            edgeKey = getEdgeKey(path[cNode][i], cNode);
            contEdgeKey = getEdgeKey(cNode, path[cNode][i]);

            if(!hashGraph.current.has(edgeKey)){
                auxEdge = hashGraph.current.get(contEdgeKey)!;
                hashGraph.current.set(contEdgeKey, {...auxEdge, selected: true});
            } else{
                auxEdge = hashGraph.current.get(edgeKey)!;
                hashGraph.current.set(edgeKey, {...auxEdge, selected: true});
            }
            aux.enqueue(path[cNode][i])
        }
    }

    if(completePath){
        pathLength.current = Math.round(dist[fromTo.to]*100)/100
        nodeList[fromTo.from]!.label = "[0,-]";
        setNPaths(auxNPath);
    }
    else {
        pathLength.current = null
        setNPaths(0);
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
            adjList[i].push([g[j], Math.round(getDistance(node, dest)*100)/100])
        }
    }

    return adjList;
}