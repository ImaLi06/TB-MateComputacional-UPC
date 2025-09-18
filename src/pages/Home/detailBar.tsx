import '../styles.css'
import styles from '../Home/detailBar.module.css'
import TextField from '../../components/textField'
import DropDown from '../../components/dropDown'
import { useContext } from 'react'
import { PathContext } from '../../common/contexts/pathContext'

export default function DetailBar(){
    return(
        <div className={`container ${styles.detailBar}`}>
            <NodeDetails/>
            <GraphDetails/>
        </div>
    )
}

function NodeDetails(){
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

function GraphDetails(){
    const pathContext = useContext(PathContext)
    return(
        <div className={styles.graphSection}>
            <h2 className={styles.sectionTitle}>Grafo</h2>
            <div className={styles.startEnd}>
                <div>
                    <label htmlFor="start">Inicio:  </label>
                    <DropDown options={[1,2,3,4]} dropDownId='start' dropDownName='start'/>
                </div>
                <div>
                    <label htmlFor="end">Final:  </label>
                    <DropDown options={[1,2,3,4]} dropDownId='end' dropDownName='end'/>
                </div>
            </div>
            <div className={styles.answer}>
                <h3>Camino más corto</h3>
                <h1>{pathContext.path ? `${pathContext.path.lenght}u` : "Null"}</h1>
                <h4>N° caminos: 2</h4>
            </div>
            <button className={styles.randomButton}>Generar aleatoriamente</button>
        </div>
    )
}