import "./ForgotPassword.css"
import { useState } from "react"
import Input from "./input/input"
import mailIcon from "../../assets/mail.svg"


export default function ForgotPasswordPage(){
    return(
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Forgot password</p>
            </div>
            <div className="inputs-wrapper">
                <Input text={"E-mail"} image={mailIcon}/>
            </div>
            <div className="button-wrapper">
                <button>
                    Send
                </button>
            </div>
        </div>
    )
}