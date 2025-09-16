import '../pages/styles.css'

interface DropDownProps{
    options: Number[]
}

export default function DropDown(props: DropDownProps){
    const {options} = props;
    return(
        <select name="" id="" className='dropDown'>
            {options.map((opc)=>{
                return(
                    <option value={`${opc}`}>{`${opc}`}</option>
                )
            })}
        </select>
    )
}