import "./Navbar.css"
import logoImage from "../../assets/logo.svg"
import logoText from "../../assets/Group 89.svg"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"


export default function Navbar(){
    const { isLoggedIn, logout } = useAuth()
    const navigate = useNavigate()

    function handleLogout(){
        logout()
        navigate("/")
    }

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
                    {isLoggedIn ? (
                        <>
                            <li><NavLink to = "/search">Search</NavLink></li>
                            <li><NavLink to = "/profile">Profile</NavLink></li>
                            <li><button className="logout-button" onClick={handleLogout}>Log out</button></li>
                        </>
                    ) : (
                        <>
                            <li><NavLink to = "/login">Login</NavLink></li>
                            <li><NavLink to = "/signup">Register</NavLink></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    )
}