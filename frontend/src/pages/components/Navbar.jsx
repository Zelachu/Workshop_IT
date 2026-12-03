import "./Navbar.css"
import { useState } from "react"
import logoImage from "../../assets/logo.svg"
import logoText from "../../assets/Group 89.svg"
import { Link } from "react-router-dom"
import { FaBars } from "react-icons/fa"


export default function Navbar(){
    return (
        <nav className="nav-container">
            <div className="logo-wrapper">
                <a href="/">
                    <img src={logoText} href="/"></img>
                    <img src={logoImage} href="/"></img>
                </a>
            </div>
            <div className="nav-wrapper">
                <ul>
                    <li>
                        <a href = "/search">Search</a>
                    </li>
                    <li>
                        <a href = "/profile">Profile</a>
                    </li>
                    <li>
                        <a href = "/login">Login</a>
                    </li>
                    <li>
                        <a href = "/signup">Register</a>
                    </li>
                </ul>
            </div>
        </nav>
    )
}