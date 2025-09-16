import '../styles.css'
import styles from '../Home/detailBar.module.css'
import TextField from '../../components/textField'
import DropDown from '../../components/dropDown'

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
            <div>
                <label htmlFor="">N° nodo:</label>
                <h3>Coordenadas</h3>
                <div className={styles.coordinates}>
                    <div>
                        <label htmlFor="">X:  </label>
                        <TextField/>
                    </div>
                    <div>
                        <label htmlFor="">Y:  </label>
                        <TextField/>
                    </div>
                </div>
            </div>
        </div>
    )
}

function GraphDetails(){
    return(
        <div className={styles.graphSection}>
            <h2 className={styles.sectionTitle}>Grafo</h2>
            <div className={styles.startEnd}>
                <div>
                    <label htmlFor="">Inicio:  </label>
                    <DropDown options={[1,2,3,4]}/>
                </div>
                <div>
                    <label htmlFor="">Final:  </label>
                    <DropDown options={[1,2,3,4]}/>
                </div>
            </div>
            <div className={styles.answer}>
                <h3>Camino más corto</h3>
                <h1>345u</h1>
                <h4>N° caminos: 2</h4>
            </div>
            <button className={styles.randomButton}>Generar aleatoriamente</button>
        </div>
    )
}