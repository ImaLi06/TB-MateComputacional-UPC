import '../pages/styles.css'

interface TextFieldProps{
    textId: string
}

export default function TextField(props: TextFieldProps){
    const {textId} = props;
    return(
        <input type="text" className='textLabel' id={textId}/>
    )
}