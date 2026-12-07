import "./input.css"
export default function Input(props){

    const {text, image, setThing} = props

    const handleChange = (e)=>{
        setThing(e.target.value)
    }

    return(
        <div className="login-input-wrapper">
            <img src={image}></img>
            <input type="text" placeholder={text} onChange={handleChange}></input>
        </div>
    )
}