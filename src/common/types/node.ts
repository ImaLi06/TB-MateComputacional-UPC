export interface Node{
    x: number;
    y: number;
    label: string|null,
    r: 10;
}

export type NodeList = Array<Node|null>;