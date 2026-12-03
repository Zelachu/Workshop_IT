import "./LogIn.css"
import { useState } from "react"
import Input from "./input/input"
import nameIcon from "../../assets/Person.svg"
import phoneIcon from "../../assets/phone.svg"
import mailIcon from "../../assets/mail.svg"
import passIcon from "../../assets/lock.svg"

export default function LogInPage(){
    return(
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Bine ai revenit influencer IT!</p>
            </div>
            <div className="inputs-wrapper">
                <Input text={"E-mail"} image={mailIcon}/>
                <Input text={"Password"} image={passIcon}/>
            </div>
            <div className="button-wrapper">
                <button>
                    Log In
                </button>
            </div>
            <div className="forgot-wrapper">
                <a href="/forgot-password">Forgot password</a>
            </div>
            <div className="no-account-wrapper">
                <a>No account? Press here to </a>
                <a href="/signup">sign up</a>
                <a>.</a>
            </div>
        </div>
    )
}