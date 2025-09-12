import '../styles.css'
import styles from './toolBar.module.css'
import tools from '../../common/constants/tools'

export default function ToolBar(){
    return (
        <div className={`container ${styles["tool-bar"]}`}>
            { tools.map( (tool) => {
                const Icon = tool.icon
                return (
                <button key={tool.id}>
                    <Icon className={`${styles["tool-icon"]} ${styles[tool.name]}`}></Icon>
                </button>
                )
            })}
        </div>
    )
}