import './Signup.css'
import Navbar from '../components/Navbar'

import mail from '../assets/mail.svg'
import lock from '../assets/lock.svg'
import person from '../assets/person.svg'
import phone from '../assets/phone.svg'

function Signup() {
    return (
        <div>

            <Navbar paginaCurenta="register"></Navbar>

            <div className="centru">

                <div className="signup-card">
                    <h2>Pregatit sa devii influencer IT?</h2>
                    <form className="signup-form">

                        <div className='input-group'>
                            <img src={person} alt="img.person"></img>
                            <input type="text" placeholder='Full name'></input>
                        </div>
                        <div className='input-group'>
                            <img src={phone} alt="img.phone"></img>
                            <input type="tel" placeholder='Telephone'></input>
                        </div>
                        <div className='input-group'>
                            <img src={mail} alt="img.mail"></img>
                            <input type="email" placeholder='E-mail'></input>
                        </div>
                        <div className='input-group'>
                            <img src={lock} alt="img.lock"></img>
                            <input type="password" placeholder='Password'></input>
                        </div>
                        <div className='input-group'>
                            <img src={lock} alt="img.lock"></img>
                            <input type="password" placeholder='Confirm Password'></input>
                        </div>

                        <button type="submit">
                            Sign up
                        </button>
                    </form>
                </div>

            </div>

        </div>
    )
}

export default Signup
