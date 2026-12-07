import "./SignUp.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Input from "./input/input"
import nameIcon from "../../assets/Person.svg"
import phoneIcon from "../../assets/phone.svg"
import mailIcon from "../../assets/mail.svg"
import passIcon from "../../assets/lock.svg"

const API_URL = import.meta.env.VITE_API_URL

export default function SignUpPage(){

    const navigate = useNavigate();

    const [remembername, setRememberName] = useState();
    const [rememberphone, setRememberPhone] = useState();
    const [rememberemail, setRememberEmail] = useState();
    const [rememberpass, setRememberPass] = useState();
    const [rememberpassconfirm, setRememberPassConfirm] = useState();

    const [error, setError] = useState();
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const server = "http://localhost:3000"
    async function handleSignUp(){
        setError()

        if(!remembername || !rememberphone || !rememberemail || !rememberpass){
            return setError("Compleateaza toate campurile")
        }
        if (rememberpass.length < 8) {
            return setError("Parola trebuie sa aibe minim 8 caractere")
        }
        if (rememberpass != rememberpassconfirm) {
            return setError("Parolele nu sunt la fel")
        }

        const requestBody = {
            name: remembername,
            phone: rememberphone,
            email: rememberemail,
            password: rememberpass
        }
        
        setLoading(true)
        try{
            const signupRequest = await fetch (API_URL + "/api/signup", {
                method: "POST",
                headers: {"content-type": "application/json"},
                body: JSON.stringify(requestBody)
            })
            const data = await signupRequest.json()

            if(!signupRequest.ok) {
                setError(data.error || "Ceva nu a fost in regula")
            } else{
                navigate("/login")
            }
        } catch(err){
            console.log(err)
            setError("Nu s-a putut contacta serverul")
        } finally{
            setLoading(false)
        }
        
    }

    if (success){
        return(
            <div className="signup-container">
                <p className="signup-success-message">Contul a fost creat! Te poti loga acum.</p>
            </div>
        )
    }

    return(
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer IT?</p>
            </div>
            <div className="inputs-wrapper">
                <Input text={"Full name"} image={nameIcon} setThing={setRememberName}/>
                <Input text={"Telephone"} image={phoneIcon} setThing={setRememberPhone}/>
                <Input text={"E-mail"} image={mailIcon} setThing={setRememberEmail}/>
                <Input text={"Password"} image={passIcon} setThing={setRememberPass}/>
                <Input text={"Confirm Password"} image={passIcon} setThing={setRememberPassConfirm}/>
            </div>

            {error && <p className="signup-error-message">{error}</p>}

            <div className="button-wrapper">
                <button disabled={loading} onClick={handleSignUp}>
                    Sign Up
                </button>
            </div>
        </div>
    )
}