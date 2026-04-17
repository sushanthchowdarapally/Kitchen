import websiteLogo from "../../assets/Logo.png"
import {
    FaPinterestSquare,
    FaInstagram,
    FaTwitter,
    FaFacebookSquare,
} from 'react-icons/fa'
import './index.css'

export default function Footer() {
    return (
        <div className="footer-container">
            <div className="footer-content">
                <div className="footer-logo-container">
                    <img
                        src={websiteLogo}
                        alt="website-footer-logo"
                        className="footer-logo"
                    />
                    <h1 className="footer-heading">Tasty Kitchens</h1>
                </div>
                <p className="footer-description">
                    The only thing we are serious about is food. Contact us on
                </p>
                <div className="social-icons-container">
                    <FaPinterestSquare
                        testid="pintrest-social-icon"
                        className="social-icon"
                    />
                    <FaInstagram testid="instagram-social-icon" className="social-icon" />
                    <FaTwitter testid="twitter-social-icon" className="social-icon" />
                    <FaFacebookSquare testid="facebook-social-icon" className="social-icon" />
                </div>
            </div>
        </div>
    )
}
