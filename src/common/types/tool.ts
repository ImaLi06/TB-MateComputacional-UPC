import type { Node } from "./node";

export interface Tool{
    id: number;
    name: string;
    icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    sicon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    onClick: (
        nodeList: Node[], 
        setNodeList: (t: Node[])=>void,
        x: number, 
        y: number
    )=>void;
    onDrag?: (
        
    )=>void;
}