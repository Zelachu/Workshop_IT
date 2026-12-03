import "./SignUp.css"
import { useState } from "react"
import Input from "./input/input"
import nameIcon from "../../assets/Person.svg"
import phoneIcon from "../../assets/phone.svg"
import mailIcon from "../../assets/mail.svg"
import passIcon from "../../assets/lock.svg"

export default function SignUpPage(){
    return(
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer IT?</p>
            </div>
            <div className="inputs-wrapper">
                <Input text={"Full name"} image={nameIcon}/>
                <Input text={"Telephone"} image={phoneIcon}/>
                <Input text={"E-mail"} image={mailIcon}/>
                <Input text={"Password"} image={passIcon}/>
                <Input text={"Confirm Password"} image={passIcon}/>
            </div>
            <div className="button-wrapper">
                <button>
                    Sign Up
                </button>
            </div>
        </div>
    )
}