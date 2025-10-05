export default function getEdgeKey(from: number, to: number) : string {
    return `${from}to${to}`;
}