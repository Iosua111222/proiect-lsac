import './Navbar.css'
import logo from '../assets/logo.svg'

function Navbar({ paginaCurenta, esteLogat }) {
    return (
        <div className="header">
            <div className="logogroup">
                <h1>Vlog</h1>
                <img src={logo} alt="Vlog IT" className="logo" ></img>
            </div>
            <div className="nav-links">
                <a href="#">Search</a>
                {esteLogat ? (
                    <>
                        <a href="#" className={paginaCurenta === 'profil' ? 'active' : ''}>Profil</a>
                        <a href="#">Logout</a>
                    </>
                ) : (
                    <>
                        <a href="#" className={paginaCurenta === 'login' ? 'active' : ''}>Login</a>
                        <a href="#" className={paginaCurenta === 'register' ? 'active' : ''}>Register</a>
                    </>
                )}
                
            </div>
        </div>
    )
}

export default Navbar
