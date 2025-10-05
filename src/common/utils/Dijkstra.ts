import type { Edge } from "../types/edge";
import type { Node } from "../types/node";
import { PriorityQueue } from "../types/priorityQueue";

export function findShortestPath(
    graph: React.RefObject<Edge[][]>,
    nodeList: Node[],
    pathLength: React.RefObject<number|null>,
    fromTo: {from: number|null, to: number|null}
){
    if(fromTo.from == null || fromTo.to == null) return;
    const nNodes = graph.current.length;

    const queue = new PriorityQueue<[number, number]>()
    const adjList = getAdjacencyList(graph.current, nodeList);
    const path = Array<number>(nNodes).fill(-1);;
    const dist = Array<number>(nNodes).fill(Number.MAX_SAFE_INTEGER);

    queue.push(0, [0, fromTo.from]);
    dist[fromTo.from] = 0;

    while(!queue.isEmpty()){
        const cPair = queue.pop();

        for(const [ind, val] of adjList[cPair[1]]){
            if(dist[ind] > dist[cPair[1]]+val){
                dist[ind] = dist[cPair[1]]+val;
                path[ind] = cPair[1];
                queue.push(dist[ind], [dist[ind], ind]);
            }
        }
    }

    const rInd = fromTo.to;
    pathLength.current = Math.round(dist[fromTo.to]*100)/100;
}

function getAdjacencyList(
    graph: Edge[][],
    nodeList: Node[],
){
    const adjList = Array<Array<[number, number]>>();
    function getDistance(a: Node, b: Node): number{
        return Math.sqrt((a.x - b.x)*(a.x - b.x)+(a.y - b.y)*(a.y - b.y));
    }

    for(let i = 0; i < graph.length; i++){
        adjList.push(Array<[number, number]>());
        for(let j = 0; j < graph[i].length; j++){
            adjList[i].push([graph[i][j].pB, getDistance(nodeList[i], nodeList[graph[i][j].pB])])
        }
    }

    return adjList;
}