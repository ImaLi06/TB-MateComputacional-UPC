import '../pages/styles.css'

interface DropDownProps{
    options: Number[];
    dropDownName: string;
    dropDownId: string;
}

export default function DropDown(props: DropDownProps){
    const {options, dropDownName, dropDownId} = props;
    return(
        <select name={dropDownName} id={dropDownId} className='dropDown'>
            {options.map((opc)=>{
                const aux = `${opc}`;
                return(
                    <option value={aux} key={aux}>{aux}</option>
                )
            })}
        </select>
    )
}