import './Navbar.css'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

function Navbar({ paginaCurenta, esteLogat }) {
    return (
        <div className="header">
            <Link to="/" className="logogroup">
                <h1>Vlog</h1>
                <img src={logo} alt="Vlog IT" className="logo" ></img>
            </Link>
            <div className="nav-links">
                <Link to="/vlogs" className={paginaCurenta === 'search' ? 'active' : ''}>Search</Link>
                {esteLogat ? (
                    <>
                        <Link to="/profile" className={paginaCurenta === 'profil' ? 'active' : ''}>Profil</Link>
                        <Link to="/">Logout</Link>
                    </>
                ) : (
                    <>
                        <Link to="/login" className={paginaCurenta === 'login' ? 'active' : ''}>Login</Link>
                        <Link to="register" className={paginaCurenta === 'register' ? 'active' : ''}>Register</Link>
                    </>
                )}
                
            </div>
        </div>
    )
}

export default Navbar
