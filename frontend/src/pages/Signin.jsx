import './Signin.css'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Navbar from '../components/Navbar'

import mail from '../assets/mail.svg'
import lock from '../assets/lock.svg'


function Signin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mesaj, setMesaj] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setMesaj("");

        if (email.trim() === "" || password.trim() === "") {
            setMesaj("Toate campurile sunt obligatorii");
            return;
        }

        try {
            const raspuns = await fetch("http://localhost:8000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const date = await raspuns.json();

            if (!raspuns.ok) {
                setMesaj(date.message || "Email sau parola incorecta");
                return;
            }

            localStorage.setItem("token", date.token);
            navigate("/profile");
        } catch (error) {
            setMesaj("Nu s-a putut conecta la server");
        }
    }

    return (
        <div>

            <Navbar paginaCurenta="login"></Navbar>

            <div className="centru">

                <div className="signin-card">
                    <h2>Bine ai revenit <br /> influencer IT!</h2>
                    <form className="signin-form" onSubmit={handleSubmit}>

                        <div className='input-group'>
                            <img src={mail} alt="img.mail"></img>
                            <input type="email" placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)}></input>
                        </div>
                        <div className='input-group'>
                            <img src={lock} alt="img.lock"></img>
                            <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}></input>
                        </div>

                        <button type="submit">
                            Log In
                        </button>

                        {mesaj && (
                            <p>{mesaj}</p>
                        )}
                    </form>
                    <p>No account? Press here to <Link to="/register">sign up</Link>.</p>
                </div>
                
            </div>
        </div>
    )
}

export default Signin
