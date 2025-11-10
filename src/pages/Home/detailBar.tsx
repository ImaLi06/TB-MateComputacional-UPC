import '../styles.css'
import styles from '../Home/detailBar.module.css'
import TextField from '../../components/textField'
import { useContext } from 'react'
import { SelectedNodeContext } from '../../common/contexts/selectedNodeHook'
import { FromToContext } from '../../common/contexts/fromToContext'
import type { NodeList } from '../../common/types/node'
import { PathLenghtContext } from '../../common/contexts/pathLenghtContext'
import { findShortestPath } from '../../common/utils/dijkstra'
import type { Edge } from '../../common/types/edge'

interface DetailBarProps{
    nodeList: NodeList,
    graph: React.RefObject<Array<number[]|null>>,
    hashGraph: React.RefObject<Map<string, Edge|null>>,
    setRdmGraphOpen: (t: boolean)=>void;
}

export default function DetailBar(props: DetailBarProps){
   return(
        <div className={`container ${styles.detailBar}`}>
            <NodeDetails/>
            <GraphDetails {...props}/>
        </div>
    )
}

function NodeDetails(){
    const selectedNode = useContext(SelectedNodeContext)
    return(
        <div className={styles.nodeSection}>
            <h2 className={styles.sectionTitle}>Nodo</h2>
            <div className={styles.nNode}>
                    <label htmlFor="nNode">N° nodo:</label>
                    <TextField textId='nNode'/>
            </div>
            <div className={styles.coordinates}>
                <h3>Coordenadas</h3>
                <div className={styles.xy}>
                    <div>
                        <label htmlFor="x-coo">X:  </label>
                        <TextField textId='x-coo'/>
                    </div>
                    <div>
                        <label htmlFor="y-coo">Y:  </label>
                        <TextField textId='y-coo'/>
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

    const { nodeList, graph, hashGraph, setRdmGraphOpen} = props;
    const handleChange = (key: "from" | "to") => (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newFromTo = {...fromTo, [key]: e.target.value};
        setFromTo(newFromTo);
        findShortestPath(graph, nodeList, pathLength, newFromTo, hashGraph)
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
                <h4>N° caminos: 1</h4>
            </div>
            <button 
                className={styles.randomButton}
                onMouseDown={()=>setRdmGraphOpen(true)}
            >Generar aleatoriamente</button>
        </div>
    )
}