import '../styles.css'
import { useRef, useEffect } from 'react';

type CanvasProps = React.CanvasHTMLAttributes<HTMLCanvasElement>;

const Canvas = (props: CanvasProps) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)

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
    }, []) 

    return <canvas {...props} ref={canvasRef}/>;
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