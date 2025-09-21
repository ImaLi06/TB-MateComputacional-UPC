import type { Node } from '../../common/types/node';
import '../styles.css'
import { useRef, useEffect } from 'react';
import drawPlane from '../../common/utils/drawPlane';

interface CanvasProps{
    nodeList: Node[];
    setNodeList: (t: Node[])=>void;
    actionclick: (
        nodeList: Node[], 
        setNodeList: (t: Node[])=>void,
        x: number, 
        y: number
    )=>void;
}

const Canvas = (props: CanvasProps) => {
    const {nodeList, setNodeList, actionclick} = props; 
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        actionclick(nodeList, setNodeList, e.pageX, e.pageY);
    }

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return;

        const context = setupFullScreenCanvas(canvas)
        if(!context) return;

        context.beginPath();
        context.moveTo(0, window.innerHeight / 2 + 0.5);
        context.lineTo(window.innerWidth, window.innerHeight / 2 + 0.5);
        context.strokeStyle = "black";
        context.lineWidth = 0.8;
        context.stroke();

        context.beginPath();
        context.moveTo(window.innerWidth/2 + 0.5, 0);
        context.lineTo(window.innerWidth/2 + 0.5, window.innerHeight);
        context.strokeStyle = "black";
        context.lineWidth = 0.8;
        context.stroke();

        drawPlane(nodeList, {zoom:1, x:0, y:0}, context);
    }, [nodeList]) 

    return <canvas ref={canvasRef} onClick={handleClick}/>;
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