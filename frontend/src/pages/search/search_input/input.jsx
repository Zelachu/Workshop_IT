import "./input.css"
import searchIcon from "../../../assets/search.svg"
export default function Input(){
    return(
        <div className="search-input-wrapper">
            <input type="text" placeholder="Search"></input>
            <img src={searchIcon}></img>
        </div>
    )
}