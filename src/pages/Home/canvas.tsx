import type { Node } from '../../common/types/node';
import '../styles.css'
import { useRef, useEffect, useContext, useState} from 'react';
import drawPlane from '../../common/utils/canvas/drawPlane';
import type { Plane } from '../../common/types/plane';
import tools from '../../common/constants/tools';
import { increaseZoom } from '../../common/utils/increaseZoom';
import { SelectedNodeContext } from '../../common/contexts/selectedNodeHook';
import type { TempEdge } from '../../common/types/tempEdge';
import type { draggedObj } from '../../common/types/dragedObject';
import type { Edge } from '../../common/types/edge';
import { findShortestPath } from '../../common/utils/dijkstra';
import { PathLenghtContext } from '../../common/contexts/pathLenghtContext';
import { FromToContext } from '../../common/contexts/fromToContext';

interface CanvasProps{
    nodeList: Node[];
    setNodeList: (t: Node[])=>void;
    plane: Plane;
    setPlane: (t: Plane)=>void;
    toolInd: number,
    graph: React.RefObject<number[][]>
    hashGraph: React.RefObject<Map<string, Edge|null>>
}

const Canvas = (props: CanvasProps) => {
    const selectedNode = useContext(SelectedNodeContext);
    const {setPathLength, pathLength} = useContext(PathLenghtContext);
    const fromTo = useContext(FromToContext);
    const [tempEdge, setTempEdge] = useState<null|TempEdge>(null);

    const {nodeList, setNodeList, toolInd, plane, setPlane, graph, hashGraph} = props; 
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const isDragging = useRef<draggedObj>(null)
    const lastMouse = useRef<{x: number, y: number}>({x: 0, y: 0})

    const toolContext = {
        isDraggin: isDragging, plane: plane, 
        setPlane: setPlane, 
        ePos: lastMouse, nodeList: nodeList, 
        setNodeList: setNodeList, setSelectedNode: selectedNode.setSelectedNode, 
        selectedNode: selectedNode.selectedNode, tempEdge: tempEdge, 
        setTempEdge: setTempEdge,
        graph: graph,
        hashGraph: hashGraph
    }

    const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        tools[toolInd].onClick(nodeList, setNodeList, e, plane, selectedNode.setSelectedNode);
    }
    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        tools[toolInd].onMouseDown({...toolContext, e: e});
    }
    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        tools[toolInd].onMouseMove({...toolContext, e: e});
    }
    const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
        tools[toolInd].onMouseUp({...toolContext, e: e});
    }
    const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
        increaseZoom(e, plane, setPlane);
    }

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return;

        const context = setupFullScreenCanvas(canvas)
        if(!context) return;
        findShortestPath(graph, nodeList, pathLength,setPathLength, fromTo.fromTo, hashGraph)
        drawPlane(nodeList, plane, context, selectedNode.selectedNode, tempEdge, graph, hashGraph.current);
    }, [nodeList, plane, selectedNode, tempEdge]) 

    return <canvas ref={canvasRef} 
    onClick={handleClick} onMouseDown={handleMouseDown}
    onMouseMove={handleMouseMove} onWheel={handleWheel}
    onMouseUp={handleMouseUp}
    />;
};

function setupFullScreenCanvas(canvas: HTMLCanvasElement) {
    const context = canvas.getContext('2d')!;
    const dpr = window.devicePixelRatio || 1;
    const scale = dpr * 2;

    canvas.width = window.innerWidth * scale;
    canvas.height = window.innerHeight * scale;

    canvas.style.width = "100%";
    canvas.style.height = "100%";
    
    context.scale(scale, scale);
    return context
}

export default Canvas;