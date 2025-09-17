import AddNodeIcon from '../../assets/addNodeIcon.svg?react'
import AddRelationIcon from '../../assets/addRelationIcon.svg?react'
import CursorIcon from '../../assets/cursorIcon.svg?react'
import DeleteIcon from '../../assets/deleteIcon.svg?react'
import sAddNodeIcon from '../../assets/sAddNodeIcon.svg?react'
import sAddRelationIcon from '../../assets/sAddRelationIcon.svg?react'
import sCursorIcon from '../../assets/sCursorIcon.svg?react'
import sDeleteIcon from '../../assets/sDeleteIcon.svg?react'

const tools = [
    {
        id: 0,
        name: "cursor",
        icon: CursorIcon,
        sicon: sCursorIcon,
        action: ()=>{}
    },
    {
        id: 1,
        name: "add-node",
        icon: AddNodeIcon,
        sicon: sAddNodeIcon,
        action: ()=>{}
    },
    {
        id: 2,
        name: "add-relation",
        icon: AddRelationIcon,
        sicon: sAddRelationIcon,
        action: ()=>{}
    },
    {
        id: 3,
        name: "delete",
        icon: DeleteIcon,
        sicon: sDeleteIcon,
        action: ()=>{}
    }
]

export default tools