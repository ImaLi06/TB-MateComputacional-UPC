import type { Edge } from "../types/edge";
import type { Node } from "../types/node";
import { PriorityQueue } from "../types/priorityQueue";

export function findShortestPath(
    graph: React.RefObject<Edge[][]>,
    nodeList: Node[],
    distance: React.RefObject<number>,
    fromTo: {from: number, to: number}
){
    const nNodes = graph.current.length;

    const queue = new PriorityQueue<[number, number]>()
    const adjList = getAdjacencyList(graph.current, nodeList);
    const dist = Array<number>(nNodes).fill(Number.MAX_SAFE_INTEGER);

    queue.push(0, [0, fromTo.from]);
    dist[fromTo.from] = 0;

    while(!queue.isEmpty()){
        const cPair = queue.pop();

        for(const [ind, val] of adjList[cPair[1]]){
            if(dist[ind] > dist[cPair[1]]+val){
                dist[ind] = dist[cPair[1]]+val;
                queue.push(dist[ind], [dist[ind], ind]);
            }
        }
    }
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