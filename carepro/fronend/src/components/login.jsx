
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Context } from "./context"
import Swal from "sweetalert2"
import { API_BASE_URL } from "../config"

export const Login = () => {
    const [email, setemails] = useState("")
    const [password, setpassword] = useState("")
    const navigate = useNavigate()
    const { setuserid, setemail, setuype } = useContext(Context)


    const Welcome = () => {
        Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
        }).fire({
            icon: "success",
            title: "Signed in successfully"
        });
    }

    const Store = async () => {
        const data = new FormData()
        data.append("email", email)
        data.append("password", password)

        const result = await fetch(`${API_BASE_URL}/api/login`, {
            method: "post",
            body: data
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                localStorage.setItem("keyname", JSON.stringify(res.jwttoken))
                setuserid(res.data._id)
                setemail(res.data.Email)
                setuype(res.data.Usertype)
            
                navigate("/")
                Welcome()
            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Unable to log in",
                    text: res.msg,
                    confirmButtonColor: "#0f766e"
                })
            }
        }
    }





    return (
        <>
            <link rel="stylesheet" href="/assets/css/style.css" />
            <main className="login-page">
                <section className="login-card" aria-label="Log in to your CarePlus customer account">
                    <aside className="login-intro">
                        <a className="login-brand" href="/" aria-label="CarePlus home">
                            <span className="login-brand-icon" aria-hidden="true">
                                <svg viewBox="0 0 32 32" fill="none">
                                    <path d="m4 14 12-10 12 10v14H4V14Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                                    <path d="M12 28V18h8v10M8 15h.01M24 15h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                            <span>CarePlus</span>
                        </a>

                        <div className="login-intro-copy">
                            <span className="login-eyebrow">YOUR HOME, IN GOOD HANDS</span>
                            <h1>Good to have you back.</h1>
                            <p>Get back to booking and managing trusted help for your home.</p>
                        </div>

                        <div className="login-services" aria-label="Available home services">
                            <span>AC repair</span>
                            <span>Plumbing</span>
                            <span>Electrical</span>
                        </div>
                        <span className="login-decoration login-decoration-one" aria-hidden="true" />
                        <span className="login-decoration login-decoration-two" aria-hidden="true" />
                    </aside>

                    <div className="login-form-panel">
                        <div className="login-form-heading">
                            <span className="login-mobile-brand">CarePlus</span>
                            <h2>Welcome back</h2>
                            <p>Log in to your customer account</p>
                        </div>

                        <form
                            className="login-form"
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <label className="login-field">
                                <span>Email address</span>
                                <input
                                    onChange={(a) => setemails(a.target.value)}
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                />
                            </label>

                            <label className="login-field">
                                <span>Password</span>
                                <input
                                    onChange={(a) => setpassword(a.target.value)}
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />
                            </label>

                            <div className="login-options">
                                <label className="login-remember">
                                    <input type="checkbox" name="rememberMe" />
                                    <span>Remember me</span>
                                </label>
                                <a href="/forgot-password">Forgot password?</a>
                            </div>

                            <button className="login-submit" type="submit" onClick={Store}>
                                Log in
                                <span aria-hidden="true">→</span>
                            </button>
                        </form>

                        <p className="login-signup">
                            New to CarePlus? <Link to="/register">Create an account</Link>
                        </p>
                        <p className="login-footnote">Reliable help for the things that keep your home running.</p>
                    </div>
                </section>
            </main>
        </>
    )
}