import type { Edge } from "../types/edge";
import type { Node, NodeList } from "../types/node";
import getEdgeKey from "./helpers/getEdgeKey";

export default function generateRandomGraph(
    xMin: number, xMax: number,
    yMin: number, yMax: number,
    nNodes: number, graph: React.RefObject<Array<number[]|null>>,
    setNodeLIst: (t: NodeList)=>void, 
    hashGraph: React.RefObject<Map<string, Edge|null>>,
    setCntNodes: (t: number)=>void
){
    graph.current = [];
    const newNodeList: NodeList = [];
    for(let i = 0; i < nNodes; i++){
        const rndX = randomInt(xMin, xMax);
        const rndy = randomInt(yMin, yMax);
        const rndNode: Node = {x: rndX, y: rndy, label: null, r: 10};
        newNodeList.push(rndNode);
        graph.current.push([]);

        const rndEdge = randomInt(1, 2);
        for(let j = 0; j < rndEdge; j++){
            const rndJ = randomInt(0, nNodes-1);
            if(rndJ == i) continue;
            const key = getEdgeKey(i, rndJ);
            const conKey = getEdgeKey(rndJ, i);
            graph.current[i]!.push(rndJ)

            if(hashGraph.current.has(conKey)){
                hashGraph.current.set(conKey, {pA: rndJ, pB: i, undirected: true, selected: false})
            } else{
                hashGraph.current.set(key, {pA: i, pB: rndJ, undirected: false, selected: false})
            }
        }
    }

    setNodeLIst(newNodeList);
    setCntNodes(nNodes);
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}