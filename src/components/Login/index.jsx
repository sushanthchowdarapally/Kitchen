import { useState } from "react"
import { useNavigate, Navigate } from "react-router-dom"
import Cookies from "js-cookie"
import "./index.css"

import loginImage from "../../assets/image.jpg"
import websiteLogo from "../../assets/Logo.png"

const Login = () => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [showSubmitError, setShowSubmitError] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    const navigate = useNavigate()

    const token = Cookies.get("jwt_token")

    if (token !== undefined) {
        return <Navigate to="/" replace />
    }

    const onChangeUsername = event => {
        setUsername(event.target.value)
    }

    const onChangePassword = event => {
        setPassword(event.target.value)
    }

    const onSubmitSuccess = jwtToken => {
        Cookies.set("jwt_token", jwtToken, {
            expires: 30,
            path: "/",
        })


        navigate("/", { replace: true })


    }

    const onSubmitFailure = () => {
        setErrorMsg("Please enter a valid Username & Password")
        setShowSubmitError(true)
    }

    const submitForm = async event => {
        event.preventDefault()


        const userDetails = { username, password }

        const url = "https://apis.ccbp.in/login"

        const options = {
            method: "POST",
            body: JSON.stringify(userDetails),
        }

        const response = await fetch(url, options)
        const data = await response.json()

        if (response.ok === true) {
            onSubmitSuccess(data.jwt_token)
        } else {
            onSubmitFailure()



        }
    }

    return (<div className="login-container">

        
        <div className="login-form-section">

            <form className="login-card" onSubmit={submitForm}>

                <div className="logo-container">
                    <img
                        src={websiteLogo}
                        alt="website logo"
                        className="login-logo"
                    />
                    <p className="logo-text">Tasty Kitchens</p>
                </div>

                <h1 className="login-title">Login</h1>

                <label htmlFor="username" className="input-label">
                    USERNAME
                </label>

                <input
                    type="text"
                    id="username"
                    className="login-input"
                    value={username}
                    onChange={onChangeUsername}
                />

                <label htmlFor="password" className="input-label">
                    PASSWORD
                </label>

                <input
                    type="password"
                    id="password"
                    className="login-input"
                    value={password}
                    onChange={onChangePassword}
                />

                <button type="submit" className="login-button">
                    Login
                </button>

                {showSubmitError && (
                    <p className="error-message">*{errorMsg}</p>
                )}

            </form>

        </div>

        <img
            src={loginImage}
            alt="website login"
            className="login-image"
        />

    </div>


    )
}

export default Login