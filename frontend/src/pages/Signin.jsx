import './Signin.css'
import Navbar from '../components/Navbar'

import mail from '../assets/mail.svg'
import lock from '../assets/lock.svg'


function Signin() {
    return (
        <div>

            <Navbar paginaCurenta="login"></Navbar>

            <div className="centru">

                <div className="signin-card">
                    <h2>Bine ai revenit <br /> influencer IT!</h2>
                    <form className="signin-form">

                        <div className='input-group'>
                            <img src={mail} alt="img.mail"></img>
                            <input type="email" placeholder='E-mail'></input>
                        </div>
                        <div className='input-group'>
                            <img src={lock} alt="img.lock"></img>
                            <input type="password" placeholder='Password'></input>
                        </div>

                        <button type="submit">
                            Log In
                        </button>
                    </form>
                    <p>No account? Press here to <a href="">sign up</a>.</p>
                </div>
                
            </div>
        </div>
    )
}

export default Signin
