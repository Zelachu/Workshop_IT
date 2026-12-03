import "./Navbar.css"
import { useState } from "react"
import logoImage from "../../assets/logo.svg"
import logoText from "../../assets/Group 89.svg"
import { Link, NavLink } from "react-router-dom"
import { FaBars } from "react-icons/fa"


export default function Navbar(){
    return (
        <nav className="nav-container">
            <div className="logo-wrapper">
                <Link to="/">
                    <img src={logoText}></img>
                    <img src={logoImage}></img>
                </Link>
            </div>
            <div className="nav-wrapper">
                <ul>
                    <li>
                        <NavLink to = "/search">Search</NavLink>
                    </li>
                    <li>
                        <NavLink to = "/profile">Profile</NavLink>
                    </li>
                    <li>
                        <NavLink to = "/login">Login</NavLink>
                    </li>
                    <li>
                        <NavLink to = "/signup">Register</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}