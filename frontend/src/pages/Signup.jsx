import './Signup.css'
import Navbar from '../components/Navbar'

import mail from '../assets/mail.svg'
import lock from '../assets/lock.svg'
import person from '../assets/person.svg'
import phoneIcon from '../assets/phone.svg'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Signup() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [mesaj, setMesaj] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setMesaj("");

        if ((name.trim() === "") || (phone.trim() === "") || (email.trim() === "") || (password.trim() === "") || (confirmPassword.trim() === "")) {
            setMesaj("Toate campurile sunt obligatorii");
            return;
        }

        if (password !== confirmPassword) {
            setMesaj("Parolele nu coincid");
            return;
        }

        try {
            const raspuns = await fetch("http://localhost:8000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, phone, email, password }),
            })
            const date = await raspuns.json();
            if (!raspuns.ok) {
                setMesaj(date.message || "Eroare la inregistrare");
                return;
            }
            navigate("/login");

        } catch(error) {
            setMesaj("Nu s-a putut conecta la server");
        }

    }

    return (
        <div>

            <Navbar paginaCurenta="register"></Navbar>

            <div className="centru">

                <div className="signup-card">
                    <h2>Pregatit sa devii influencer IT?</h2>

                    <form className="signup-form" onSubmit={handleSubmit}>

                        <div className='input-group'>
                            <img src={person} alt="img.person"></img>
                            <input type="text" placeholder='Full name' value={name} onChange={(e) => setName(e.target.value)}></input>
                        </div>
                        <div className='input-group'>
                            <img src={phoneIcon} alt="img.phone"></img>
                            <input type="tel" placeholder='Telephone' value={phone} onChange={(e) => setPhone(e.target.value)}></input>
                        </div>
                        <div className='input-group'>
                            <img src={mail} alt="img.mail"></img>
                            <input type="email" placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)}></input>
                        </div>
                        <div className='input-group'>
                            <img src={lock} alt="img.lock"></img>
                            <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}></input>
                        </div>
                        <div className='input-group'>
                            <img src={lock} alt="img.lock"></img>
                            <input type="password" placeholder='Confirm Password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}></input>
                        </div>

                        <button type="submit">
                            Sign up
                        </button>

                        {mesaj && (
                            <p>{mesaj}</p>
                        )}
                    </form>
                </div>

            </div>

        </div>
    )
}

export default Signup
