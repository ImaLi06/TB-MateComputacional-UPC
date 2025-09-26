import type { Node } from "./node";
import type { Plane } from "./plane";

export interface Tool{
    id: number;
    name: string;
    icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    sicon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    onClick: (
        nodeList: Node[], 
        setNodeList: (t: Node[])=>void,
        e: React.MouseEvent<HTMLCanvasElement>,
        plane: Plane
    )=>void;
    onMouseMove: (
        isDraggin: React.RefObject<boolean>,
        plane: Plane,
        setPlane: (t: Plane)=>void,
        e: React.MouseEvent<HTMLCanvasElement>,
        ePos: React.RefObject<{ x: number; y: number}>
    )=>void;
    onMouseDown: (
        isDraggin: React.RefObject<boolean>,
        ePos: React.RefObject<{x: number, y: number}>,
        e: React.MouseEvent<HTMLCanvasElement>,
        nodeList: Node[],
        setNodeList: (t: Node[]) => void,
        setSelectedNode: (t: number) => void,
        plane: Plane
    )=>void;
    onMouseUp: (
        isDraggin: React.RefObject<boolean>
    )=>void;
}