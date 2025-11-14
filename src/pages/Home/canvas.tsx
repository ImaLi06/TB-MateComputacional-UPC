import type { NodeList } from '../../common/types/node';
import '../styles.css'
import { useRef, useEffect, useContext} from 'react';
import drawPlane from '../../common/utils/canvas/drawPlane';
import type { Plane } from '../../common/types/plane';
import tools from '../../common/constants/tools';
import { increaseZoom } from '../../common/utils/increaseZoom';
import { SelectedNodeContext } from '../../common/contexts/selectedNodeHook';
import type { TempEdge } from '../../common/types/tempEdge';
import type { draggedObj } from '../../common/types/dragedObject';
import type { Edge } from '../../common/types/edge';
import { PathLenghtContext } from '../../common/contexts/pathLenghtContext';
import { FromToContext, type FromTo } from '../../common/contexts/fromToContext';

interface CanvasProps{
    nodeList: NodeList;
    setNodeList: (t: NodeList)=>void;
    plane: Plane;
    setPlane: (t: Plane)=>void;
    toolInd: number,
    graph: React.RefObject<Array<number[]|null>>,
    hashGraph: React.RefObject<Map<string, Edge|null>>,
    tempEdge: null|TempEdge,
    setTempEdge: (t: null|TempEdge)=>void;
    setFromTo: (t: FromTo)=>void;
    cntNodes: number;
    setCntNodes: (t: number)=>void;
    step: number,
    setStep: (t: number)=>void,
    maxStep: React.RefObject<number>,
    setNPath: (t: number)=>void
}

const Canvas = (props: CanvasProps) => {
    const selectedNode = useContext(SelectedNodeContext);
    const pathLenght = useContext(PathLenghtContext);
    const fromTo = useContext(FromToContext);

    const {
        nodeList, setNodeList, toolInd, plane, setPlane, graph, hashGraph, tempEdge, 
        setTempEdge, setFromTo, setCntNodes, cntNodes, step, setStep, maxStep, setNPath
    } = props; 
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
        hashGraph: hashGraph,
        pathLenght: pathLenght,
        fromTo: fromTo.fromTo,
        setFromTo: setFromTo,
        setCntNodes: setCntNodes,
        cntNodes: cntNodes,
        step: step, setStep: setStep,
        maxStep: maxStep,
        setNPath: setNPath
    }

    const handleClick = () => {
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