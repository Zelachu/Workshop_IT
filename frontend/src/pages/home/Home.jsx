import "./Home.css"
import { useState } from "react"
import logoImage from "../../assets/logo.svg"
import logoText from "../../assets/Group 89.svg"

export default function HomePage(){

    return( 
        <div className="home-container">
            <div className="blue-logo-filter">
                <img src={logoText}></img>
                <img src={logoImage}></img>
            </div>
            <div className="text-wrapper">
                <h3>Bine ai venit la platforma de vloguri a departamentului de IT!</h3>
            </div>

        </div>
    )
}