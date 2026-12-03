import "./input.css"
export default function Input(props){

    const {text, image} = props

    return(
        <div className="input-wrapper">
            <img src={image}></img>
            <input type="text" placeholder={text}></input>
        </div>
    )
}