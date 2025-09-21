import AddNodeIcon from '../../assets/addNodeIcon.svg?react'
import AddRelationIcon from '../../assets/addRelationIcon.svg?react'
import CursorIcon from '../../assets/cursorIcon.svg?react'
import DeleteIcon from '../../assets/deleteIcon.svg?react'
import sAddNodeIcon from '../../assets/sAddNodeIcon.svg?react'
import sAddRelationIcon from '../../assets/sAddRelationIcon.svg?react'
import sCursorIcon from '../../assets/sCursorIcon.svg?react'
import sDeleteIcon from '../../assets/sDeleteIcon.svg?react'
import type { Tool } from '../types/tool'
import addNode from '../utils/addNode'
import deleteNode from '../utils/deleteNode'

const tools: Tool[] = [
    {
        id: 0,
        name: "cursor",
        icon: CursorIcon,
        sicon: sCursorIcon,
        onClick: ()=>{}
    },
    {
        id: 1,
        name: "add-node",
        icon: AddNodeIcon,
        sicon: sAddNodeIcon,
        onClick: addNode,
    },
    {
        id: 2,
        name: "add-relation",
        icon: AddRelationIcon,
        sicon: sAddRelationIcon,
        onClick: ()=>{}
    },
    {
        id: 3,
        name: "delete",
        icon: DeleteIcon,
        sicon: sDeleteIcon,
        onClick: deleteNode
    }
]

export default tools