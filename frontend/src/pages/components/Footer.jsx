import './Footer.css'
import instagramIcon from "../../assets/instagram.svg"
import facebookIcon from "../../assets/facebook.svg"
import youtubeIcon from "../../assets/youtube.svg"
import twitchIcon from "../../assets/twitch.svg"

export default function Footer(){
    return(
        <footer className="footer-container">
            <div className="socials-wrapper">
                <a href="https:/instagram.com/lsacbucuresti" target="_blank">
                    <img src={instagramIcon}></img>
                </a>
                <a href="https://www.facebook.com/LsacBucuresti/" target="_blank">
                    <img src={facebookIcon}></img>
                </a>
                <a href="https://www.youtube.com/LSACBucuresti" target="_blank">
                    <img src={youtubeIcon}></img>
                </a>
                <a href="https://www.twitch.tv/lsac_bucuresti" target="_blank">
                    <img src={twitchIcon}></img>
                </a>
            </div>
        </footer>
    )
}