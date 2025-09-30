import type { Node } from '../../common/types/node';
import '../styles.css'
import { useRef, useEffect, useContext } from 'react';
import drawPlane from '../../common/utils/canvas/drawPlane';
import type { Plane } from '../../common/types/plane';
import tools from '../../common/constants/tools';
import { increaseZoom } from '../../common/utils/increaseZoom';
import { SelectedNodeContext } from '../../common/contexts/selectedNodeHook';

interface CanvasProps{
    nodeList: Node[];
    setNodeList: (t: Node[])=>void;
    plane: Plane;
    setPlane: (t: Plane)=>void;
    toolInd: number
}

const Canvas = (props: CanvasProps) => {
    const selectedNode = useContext(SelectedNodeContext);

    const {nodeList, setNodeList, toolInd, plane, setPlane} = props; 
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const isDragging = useRef<"node"|"plane"|null>(null)
    const lastMouse = useRef<{x: number, y: number}>({x: 0, y: 0})

    const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        tools[toolInd].onClick(nodeList, setNodeList, e, plane, selectedNode.setSelectedNode);
    }
    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        tools[toolInd].onMouseDown(
            isDragging, lastMouse, e, nodeList, selectedNode.setSelectedNode, plane
        );
    }
    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        tools[toolInd].onMouseMove(
            isDragging, plane, setPlane, e, lastMouse, nodeList, setNodeList, selectedNode.selectedNode
        );
    }
    const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
        increaseZoom(e, plane, setPlane);
    }

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return;

        const context = setupFullScreenCanvas(canvas)
        if(!context) return;

        drawPlane(nodeList, plane, context, selectedNode.selectedNode);
    }, [nodeList, plane, selectedNode]) 

    useEffect(() => {
        function handleMouseUp() {
            tools[toolInd].onMouseUp(isDragging);
        }
        window.addEventListener("mouseup", handleMouseUp);
        return () => window.removeEventListener("mouseup", handleMouseUp);
    }, [toolInd]);

    return <canvas ref={canvasRef} 
    onClick={handleClick} onMouseDown={handleMouseDown}
    onMouseMove={handleMouseMove} onWheel={handleWheel}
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