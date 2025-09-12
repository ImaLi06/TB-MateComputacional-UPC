import AddNodeIcon from '../../assets/addNodeIcon.svg?react'
import AddRelationIcon from '../../assets/addRelationIcon.svg?react'
import CursorIcon from '../../assets/cursorIcon.svg?react'
import DeleteIcon from '../../assets/deleteIcon.svg?react'

const tools = [
    {
        id: 0,
        name: "cursor",
        icon: CursorIcon,
        action: ()=>{}
    },
    {
        id: 1,
        name: "add-node",
        icon: AddNodeIcon,
        action: ()=>{}
    },
    {
        id: 2,
        name: "add-relation",
        icon: AddRelationIcon,
        action: ()=>{}
    },
    {
        id: 3,
        name: "delete",
        icon: DeleteIcon,
        action: ()=>{}
    }
]

export default tools