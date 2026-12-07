import "./LogIn.css"
import { useState } from "react"
import Input from "./input/input"
import nameIcon from "../../assets/Person.svg"
import phoneIcon from "../../assets/phone.svg"
import mailIcon from "../../assets/mail.svg"
import passIcon from "../../assets/lock.svg"
import { Link } from "react-router-dom"


export default function LogInPage(){
    const [rememberemail, setRememberEmail] = useState();
    const [rememberphone, setRememberPhone] = useState();


    return(
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Bine ai revenit influencer IT!</p>
            </div>
            <div className="inputs-wrapper">
                <Input text={"E-mail"} image={mailIcon} setThing={setRememberEmail}/>
                <Input text={"Password"} image={passIcon} setThing={setRememberPhone}/>
            </div>
            <div className="button-wrapper">
                <button>
                    Log In
                </button>
            </div>
            <div className="forgot-wrapper">
                <Link to ="/forgot-password">Forgot password</Link>
            </div>
            <div className="no-account-wrapper">
                <a>No account? Press here to </a>
                <Link to="/signup">sign up</Link>
                <a>.</a>
            </div>
        </div>
    )
}