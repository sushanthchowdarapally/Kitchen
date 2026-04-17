import { Link, useNavigate, useLocation } from "react-router-dom"
import Cookies from "js-cookie"
import websiteLogo from "../../assets/Logo.png"
import './index.css'

const Header = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const onClickLogout = () => {
        Cookies.remove("jwt_token")
        navigate("/login")
    }

    const { pathname } = location

    return (
        <nav className="nav-container">
            <div className="nav-content">
                <div className="logo-section" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
                    <img src={websiteLogo} alt="website logo" className="logo-image" />
                    <h1 className="logo-title">Tasty Kitchens</h1>
                </div>
                <div>
                    <ul className="nav-links">
                        <Link to="/" >
                            <li className={`nav-item ${pathname === '/' ? 'active' : ''}`}>Home</li>
                        </Link>
                        <Link to="/cart" >
                            <li className={`nav-item ${pathname === '/cart' ? 'active' : ''}`}>Cart</li>
                        </Link>
                        <li>
                            <button onClick={onClickLogout} type="button"
                                className="logout-button"
                            > Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )

}

export default Header