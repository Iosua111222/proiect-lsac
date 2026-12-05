import Navbar from "../components/Navbar"
import './Homepage.css'

import youtube from '../assets/socialmedia/youtube.svg'
import instagram from '../assets/socialmedia/instagram.svg'
import facebook from '../assets/socialmedia/facebook.svg'
import twitch from '../assets/socialmedia/twitch.svg'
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
                    <footer className="footer">
                        <a href="#">
                            <img src={instagram}></img>
                        </a>
                        <a href="#">
                            <img src={facebook}></img>
                        </a>
                        <a href="#">
                            <img src={youtube}></img>
                        </a>
                        <a href="#">
                            <img src={twitch}></img>
                        </a>
                    </footer>
                </section>
                
            </div>
        </div>
    )
}

export default Homepage
