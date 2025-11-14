import type { FromTo } from "../contexts/fromToContext";
import type { draggedObj } from "./dragedObject";
import type { Edge } from "./edge";
import type { Node, NodeList } from "./node";
import type { Plane } from "./plane";
import type { TempEdge } from "./tempEdge";

export interface Tool{
    id: number;
    name: string;
    icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    sicon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    onClick: (
        nodeList: Node[], 
        setNodeList: (t: Node[])=>void,
        e: React.MouseEvent<HTMLCanvasElement>,
        plane: Plane,
        setSelectedNode: (t:number)=>void
    )=>void;
    onMouseMove: (t: ToolContext)=>void;
    onMouseDown: (t: ToolContext)=>void;
    onMouseUp: (t: ToolContext)=>void;
}

export interface ToolContext{
    isDraggin: React.RefObject<draggedObj>,
    plane: Plane,
    setPlane: (t: Plane)=>void,
    e: React.MouseEvent<HTMLCanvasElement>,
    ePos: React.RefObject<{ x: number; y: number}>,
    nodeList: NodeList,
    setNodeList: (t: NodeList) => void,
    setSelectedNode: (t: number) => void,
    selectedNode: number,
    tempEdge: TempEdge|null,
    setTempEdge: (t: TempEdge|null)=>void,
    graph: React.RefObject<Array<number[]|null>>,
    hashGraph: React.RefObject<Map<string,Edge|null>>,
    pathLenght: React.RefObject<number|null>,
    fromTo: FromTo,
    setFromTo: (t: FromTo)=>void;
    cntNodes: number;
    setCntNodes: (t: number)=>void;
    step: number,
    setStep: (t: number)=>void,
    maxStep: React.RefObject<number>,
    setNPath: (t: number)=>void
}