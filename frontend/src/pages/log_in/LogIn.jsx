import "./LogIn.css"
import { useState } from "react"
import Input from "./input/input"
import nameIcon from "../../assets/Person.svg"
import phoneIcon from "../../assets/phone.svg"
import mailIcon from "../../assets/mail.svg"
import passIcon from "../../assets/lock.svg"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

const API_URL = import.meta.env.VITE_API_URL


export default function LogInPage(){
    const navigate = useNavigate();
    const { login } = useAuth();

    const [rememberemail, setRememberEmail] = useState();
    const [rememberpass, setRememberPass] = useState();

    const [error, setError] = useState();
    const [loading, setLoading] = useState(false);

    async function handleLogIn(){
        setError()

        if(!rememberemail || !rememberpass){
            return setError("Please enter your email and passworsd")
        }

        setLoading(true)
        try{
            const loginRequest = await fetch(API_URL + "/api/login", {
                method: "POST",
                headers: {'content-type': 'application/json'},
                body: JSON.stringify({email: rememberemail, password: rememberpass})
            })
            const data = await loginRequest.json()

            if (!loginRequest.ok){
                setError(data.error || "Something went wrong")
            }else{
                login(data.token)
                navigate("/")
            }
        } catch (err){
            console.error(err)
            setError("Could not reach the server")
        } finally {
            setLoading(false)
        }
    }


    return(
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Bine ai revenit influencer IT!</p>
            </div>
            <div className="inputs-wrapper">
                <Input text={"E-mail"} image={mailIcon} setThing={setRememberEmail}/>
                <Input text={"Password"} image={passIcon} setThing={setRememberPass}/>
            </div>

            {error && <p className="login-error-message">{error}</p>}

            <div className="button-wrapper">
                <button disabled={loading} onClick={handleLogIn}>
                    Log In
                </button>
            </div>
            {/* <div className="forgot-wrapper">
                <Link to ="/forgot-password">Forgot password</Link>
            </div> */}
            <div className="no-account-wrapper">
                <a>No account? Press here to </a>
                <Link to="/signup">sign up</Link>
                <a>.</a>
            </div>
        </div>
    )
}