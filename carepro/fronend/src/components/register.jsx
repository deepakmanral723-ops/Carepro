import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { API_BASE_URL } from "../config"

export const Register = () => {

    const [fname, setfname] = useState("")
    const [lname, setlname] = useState("")
    const [email, setemail] = useState("")
    const [phone, setphone] = useState(0)
    const [password, setpassword] = useState("")

    const navigate = useNavigate()



    const Submitdata = async () => {
        const data = new FormData()
        data.append("fname", fname)
        data.append("lname", lname)
        data.append("email", email)
        data.append("phone", phone)
        data.append("password", password)


        const result = await fetch(`${API_BASE_URL}/api/register`, {
            method: "post",
            body: data
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                Swal.fire({
                    icon: "success",
                    title: "Account created",
                    text: "Your CarePlus account has been created successfully.",
                    confirmButtonColor: "#0f766e"
                })
                navigate("/login")

            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Registration failed",
                    text: res.msg,
                    confirmButtonColor: "#0f766e"
                })
            }
        }

    }






    return (
        <>
            <link rel="stylesheet" href="/assets/css/style.css" />

            <main className="register-page">
                <section className="register-card" aria-label="Create a customer account">
                    <aside className="register-intro">
                        <a className="register-brand" href="/" aria-label="CarePlus home">
                            <span className="register-brand-icon" aria-hidden="true">
                                <svg viewBox="0 0 32 32" fill="none">
                                    <path d="m4 14 12-10 12 10v14H4V14Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                                    <path d="M12 28V18h8v10M8 15h.01M24 15h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                            <span>CarePlus</span>
                        </a>

                        <div className="register-intro-copy">
                            <span className="register-eyebrow">YOUR HOME, IN GOOD HANDS</span>
                            <h1>Home repairs, handled right.</h1>
                            <p>Find trusted local pros for AC repair, plumbing, and electrical work.</p>
                        </div>

                        <div className="register-trust">
                            <span className="register-trust-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M12 3 5 6v5c0 4.5 2.9 8.3 7 10 4.1-1.7 7-5.5 7-10V6l-7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                                    <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                            <span>Book local service pros with confidence.</span>
                        </div>
                        <span className="register-decoration register-decoration-one" aria-hidden="true" />
                        <span className="register-decoration register-decoration-two" aria-hidden="true" />
                    </aside>

                    <div className="register-form-panel">
                        <div className="register-form-heading">
                            <span className="register-mobile-brand">CarePlus</span>
                            <h2>Create your customer account</h2>
                            <p>Already have an account? <Link to="/login">Log in</Link></p>
                        </div>

                        <form
                            className="register-form"
                            onSubmit={(event) => {
                                event.preventDefault()
                                Submitdata()
                            }}
                        >
                            <div className="register-field-row">
                                <label className="register-field">
                                    <span>First name</span>
                                    <input onChange={(a) => setfname(a.target.value)} type="text" name="firstName" placeholder="e.g. Alex" autoComplete="given-name" required />
                                </label>
                                <label className="register-field">
                                    <span>Last name</span>
                                    <input onChange={(a) => setlname(a.target.value)} type="text" name="lastName" placeholder="e.g. Morgan" autoComplete="family-name" required />
                                </label>
                            </div>

                            <label className="register-field">
                                <span>Email address</span>
                                <input onChange={(a) => setemail(a.target.value)} type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                            </label>

                            <label className="register-field">
                                <span>Phone number <span className="register-optional">(optional)</span></span>
                                <input onChange={(a) => setphone(a.target.value)} type="tel" name="phone" placeholder="Your phone number" autoComplete="tel" />
                            </label>

                            <div className="register-field-row">
                                <label className="register-field">
                                    <span>Password</span>
                                    <input onChange={(a) => setpassword(a.target.value)} type="password" name="password" placeholder="At least 8 characters" autoComplete="new-password" minLength="8" required />
                                </label>

                            </div>

                            <label className="register-terms">
                                <input type="checkbox" name="terms" required />
                                <span>I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.</span>
                            </label>

                            <button className="register-submit" type="submit">
                                Create account
                                <span aria-hidden="true">→</span>
                            </button>
                        </form>

                        <p className="register-footnote">Book and manage your home services all in one place.</p>
                    </div>
                </section>
            </main>
        </>
    )
}