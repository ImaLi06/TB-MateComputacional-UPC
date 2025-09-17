import '../styles.css'
import styles from './toolBar.module.css'
import tools from '../../common/constants/tools'

interface ToolBarProps{
    sTool: string;
    setTool: (t: string)=>void;
}

export default function ToolBar(props: ToolBarProps){
    const {sTool, setTool} = props;

    return (
        <div className={`container ${styles["tool-bar"]}`}>
            { tools.map( (tool) => {
                const selected = sTool == tool.name;
                const Icon = selected? tool.sicon : tool.icon;
                return (
                    <button key={tool.id} onClick={()=>setTool(tool.name)} className={`${selected?styles["s-button"]:""}`}>
                        <Icon className={`${styles["tool-icon"]} ${styles[tool.name]}`}></Icon>
                    </button>
                )
            })}
        </div>
    )
}