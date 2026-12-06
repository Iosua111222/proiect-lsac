import './Footer.css'

import youtube from '../assets/socialmedia/youtube.svg'
import instagram from '../assets/socialmedia/instagram.svg'
import facebook from '../assets/socialmedia/facebook.svg'
import twitch from '../assets/socialmedia/twitch.svg'

function Footer() {
    return (
        <footer className="footer">
            <a href="https://www.instagram.com/lsacbucuresti/" target="_blank" rel="noopener noreferrer">
                <img src={instagram}></img>
            </a>
            <a href="https://www.facebook.com/LsacBucuresti/?locale=ro_RO" target="_blank" rel="noopener noreferrer">
                <img src={facebook}></img>
            </a>
            <a href="https://www.youtube.com/user/LSACBucuresti" target="_blank" rel="noopener noreferrer">
                <img src={youtube}></img>
            </a>
            <a href="https://www.twitch.tv/lsac_bucuresti?lang=ro" target="_blank" rel="noopener noreferrer">
                <img src={twitch}></img>
            </a>
        </footer>
    )
}

export default Footer
