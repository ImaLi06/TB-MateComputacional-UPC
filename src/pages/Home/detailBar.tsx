import '../styles.css'
import styles from '../Home/detailBar.module.css'
import { useContext } from 'react'
import { SelectedNodeContext } from '../../common/contexts/selectedNodeHook'
import { FromToContext } from '../../common/contexts/fromToContext'
import type { NodeList } from '../../common/types/node'
import { PathLenghtContext } from '../../common/contexts/pathLenghtContext'
import { findShortestPath } from '../../common/utils/dijkstra'
import type { Edge } from '../../common/types/edge'
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface DetailBarProps{
    nodeList: NodeList,
    graph: React.RefObject<Array<number[]|null>>,
    hashGraph: React.RefObject<Map<string, Edge|null>>,
    setRdmGraphOpen: (t: boolean)=>void;
    cntNodes: number;
    maxStep: React.RefObject<number>,
    step: number,
    setStep: (t: number)=>void,
    setNPath: (t: number)=>void,
    nPath: number
}

export default function DetailBar(props: DetailBarProps){
   return(
        <div className={`container ${styles.detailBar}`}>
            <NodeDetails {...props}/>
            <GraphDetails {...props}/>
        </div>
    )
}

function NodeDetails(props: DetailBarProps){
    const {nodeList} = props;
    const selectedNode = useContext(SelectedNodeContext)
    const {cntNodes} = props;

    return(
        <div className={styles.nodeSection}>
            <h2 className={styles.sectionTitle}>Nodo</h2>
            <div className={styles.nNode}>
                    <span>Numero de nodos: {cntNodes}</span>
            </div>
            <div className={styles.coordinates}>
                <h3>Coordenadas:</h3>
                <div className={styles.xy}>
                    <div>
                        <span>X:  </span>
                        <span>
                            {nodeList[selectedNode.selectedNode]? Math.round(nodeList[selectedNode.selectedNode]!.x*100)/100 : "-"}
                        </span>
                    </div>
                    <div>
                        <span>Y:  </span>
                        <span>
                            {nodeList[selectedNode.selectedNode]? Math.round(nodeList[selectedNode.selectedNode]!.y*100)/100 : "-"}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

function GraphDetails(props: DetailBarProps){
    const pathLength = useContext(PathLenghtContext);
    const context = useContext(FromToContext);
    const { fromTo, setFromTo } = context;

    const { nodeList, graph, hashGraph, setRdmGraphOpen, step, maxStep, 
        setStep, nPath, setNPath
    } = props;
    const handleChange = (key: "from" | "to") => (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newFromTo = {...fromTo, [key]: e.target.value == "-"? null : e.target.value};
        setFromTo(newFromTo);
        findShortestPath(graph, nodeList, pathLength, newFromTo, hashGraph, false, step, setStep, maxStep, setNPath)
    };

    return(
        <div className={styles.graphSection}>
            <h2 className={styles.sectionTitle}>Grafo</h2>
            <div className={styles.startEnd}>
                <div>
                    <label htmlFor="start">Inicio:  </label>
                    <select id="start" name="start" onChange={handleChange("from")} value={fromTo.from??"-1"}>
                    <option value="-">-</option>
                    {nodeList.map((node, ind) => node != null ? <option key={ind} value={ind}>{ind + 1}</option> : null)}
                    </select>
                </div>
                <div>
                    <label htmlFor="end">Final:  </label>
                    <select id="end" name="end" onChange={handleChange("to")} value={fromTo.to??"-1"}>
                    <option value="-">-</option>
                    {nodeList.map((node, ind) => node != null ? <option key={ind} value={ind}>{ind + 1}</option> : null)}
                    </select>
                </div>
            </div>
            <div className={styles.answer}>
                <h3>Camino más corto</h3>
                <h1>{pathLength.current? `${pathLength.current}u` : "Null"}</h1>
                <h4>N° caminos: {nPath}</h4>
            </div>
            <button 
                className={styles.randomButton}
                onMouseDown={()=>setRdmGraphOpen(true)}
            >Generar aleatoriamente</button>
            <div className={styles.rows}>
                <FaArrowLeft className={styles.arrowButton} onMouseDown={()=>{
                    setStep(Math.max(step-1, 1));
                    findShortestPath(graph, nodeList, pathLength, fromTo, hashGraph, true, Math.max(step-1, 1), setStep, maxStep, setNPath)
                }}/>
                <FaArrowRight className={styles.arrowButton} onMouseDown={()=>{
                    setStep(Math.min(step+1, maxStep.current));
                    findShortestPath(graph, nodeList, pathLength, fromTo, hashGraph, true, Math.min(step+1, maxStep.current), 
                    setStep, maxStep, setNPath
                )
                }}/>
            </div>
        </div>
    )
}