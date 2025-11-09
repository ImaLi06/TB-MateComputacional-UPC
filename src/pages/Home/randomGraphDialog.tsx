import { useState } from "react";
import styles from "./randomGraphDialog.module.css"

interface DialogProps{
    setRdmGraphOpen: (t: boolean)=>void;
}

export default function RandomGraphDialog(props: DialogProps) {
    const {setRdmGraphOpen} = props;

    const [xMin, setXMin] = useState("-10");
    const [xMax, setXMax] = useState("10");
    const [yMin, setYMin] = useState("-10");
    const [yMax, setYMax] = useState("10");
    const [cantidadNodos, setCantidadNodos] = useState("8");

    return (
    <>
      <div className={styles.background}></div>
      <div className={`container ${styles.body}`}>
        <div>
            <label className={`${styles.span}`} htmlFor="xMin">X mínimo:</label>
            <input 
                id="xMin"
                type="number" className={`${styles.input}`}
                value={xMin} 
                onChange={(e) => setXMin(e.target.value)}
            />
        </div>
        <div>
            <label className={`${styles.span}`} htmlFor="xMax">X máximo:</label>
            <input 
                id="xMax"
                type="number" className={`${styles.input}`}
                value={xMax} 
                onChange={(e) => setXMax(e.target.value)}
            />
        </div>
        <div>
            <label className={`${styles.span}`} htmlFor="yMin">Y mínimo:</label>
            <input 
                id="yMin"
                type="number" className={`${styles.input}`}
                value={yMin} 
                onChange={(e) => setYMin(e.target.value)}
            />
        </div>
        <div>
            <label className={`${styles.span}`} htmlFor="yMax">Y máximo:</label>
            <input
                id="yMax" 
                type="number" className={`${styles.input}`}
                value={yMax} 
                onChange={(e) => setYMax(e.target.value)}
            />
        </div>
        <div>
            <label className={`${styles.span}`} htmlFor="nNodos">Cantidad de nodos:</label>
            <input
                id="nNodos"
                type="number" className={`${styles.input}`}
                value={cantidadNodos} 
                onChange={(e) => setCantidadNodos(e.target.value)}
            />
        </div>
        <div>
            <button 
                className={`${styles.button} ${styles.cancelar}`}
                onMouseDown={()=>setRdmGraphOpen(false)}
            >Cancelar</button>
            <button className={`${styles.button} ${styles.generar}`}>Generar</button>
        </div>
      </div>
    </>
    );
}