import Navbar from "../components/Navbar"
import './Homepage.css'

import itvlogs from '../assets/it-vlogs.svg'

function Homepage({ esteLogat }) {
    return (
        <div>

            <Navbar esteLogat={esteLogat}> </Navbar>

            <div className="homepage-background">
                <section className="hero-sus">
                    <img src={itvlogs} alt="IT VLOGS" className="hero-logo"></img>
                    <h1 className="hero-title">VLOGS</h1>
                </section>

                <section className="banda-albastra">
                    <p>{esteLogat ? "Ai intrat în cont! Hatz cu vlog" : "Bine ai venit la platforma de vloguri a departamentului de IT!"}</p>
                </section>

                <section className="hero-jos">
                    
                </section>
                
            </div>
        </div>
    )
}

export default Homepage
