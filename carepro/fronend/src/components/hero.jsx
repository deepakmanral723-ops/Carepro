
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { API_BASE_URL } from "../config"

export const Hero = () => {
    const navigate = useNavigate()
  

    const [data, setdata] = useState([])

    const detail = async () => {

        const result = await fetch(`${API_BASE_URL}/api/getservices`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setdata(res.data)
            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Unable to load services",
                    text: res.data,
                    confirmButtonColor: "#0f766e"
                })
            }
        }
    }
    useEffect(() => { detail() }, [])

    return (

        <>
            <link rel="stylesheet" href="/assets/css/style.css" />
            <main className="landing-page">
              
                <section className="landing-hero" aria-labelledby="landing-title">
                    <span id="home" className="carepro-anchor" />
                    <div className="landing-hero-inner">
                        <div className="landing-copy">
                            <p className="landing-eyebrow"><span /> A BETTER HOME STARTS HERE</p>
                            <h1 id="landing-title">Home services,<br />made <em>simple.</em></h1>
                            <p className="landing-description">
                                Book trusted professionals for plumbing, electrical, AC repair and more. Quality home services at your fingertips.
                            </p>
                            <div className="carepro-search" role="search">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                                <input type="search" aria-label="Search services" placeholder="Search for a service..." />
                            </div>
                            <div className="landing-actions">
                                <a className="landing-button landing-button-primary" href="#services">
                                    Explore Services <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                            <div className="carepro-trust-row">
                                <div className="carepro-trust-item">
                                    <span className="carepro-trust-check" aria-hidden="true">✓</span>
                                    <span>Trusted Professionals</span>
                                </div>
                                <div className="carepro-trust-item">
                                    <span className="carepro-trust-check" aria-hidden="true">✓</span>
                                    <span>Quality Service</span>
                                </div>
                                <div className="carepro-trust-item">
                                    <span className="carepro-trust-check" aria-hidden="true">✓</span>
                                    <span>Easy Booking</span>
                                </div>
                            </div>
                        </div>

                        <div className="landing-visual">
                            <div className="landing-image-frame">
                                <img
                                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=85"
                                    alt="A technician working on a home electrical repair"
                                />
                                <div className="landing-image-wash" aria-hidden="true" />
                                <div className="landing-image-caption">
                                    <span className="landing-caption-icon" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span><strong>Home repairs, handled</strong><small>AC, electrical &amp; plumbing</small></span>
                                </div>
                            </div>
                            <div className="landing-floating-note">
                                <span className="landing-note-spark" aria-hidden="true">✳</span>
                                <span><strong>CarePro professionals</strong><small>Quality help for your home</small></span>
                            </div>
                            <span className="landing-visual-dot landing-visual-dot-one" aria-hidden="true" />
                            <span className="landing-visual-dot landing-visual-dot-two" aria-hidden="true" />
                        </div>
                    </div>
                    <a className="landing-scroll-cue" href="#services"><span /> Explore trusted home services</a>
                </section>

                <section className="landing-services" id="services" aria-labelledby="services-title">
                    <div className="landing-section-heading">
                        <div>
                            <p className="landing-eyebrow">RELIABLE HOME SERVICES</p>
                            <h2 id="services-title">The right pro for every fix.</h2>
                        </div>
                        <p>From cooling and wiring to pipes and faucets, find help for the work your home needs.</p>
                    </div>
                    <div className="landing-service-grid">


                        {
                            data.map((a) =>
                                <article className="landing-service-card" key={a._id}>
                                    <img
                                        className="landing-service-image"
                                        src={a.Simg?.startsWith("https://") ? a.Simg : `${API_BASE_URL}/uploads/${encodeURIComponent(a.Simg)}`}
                                        alt={`${a.Name} service`}
                                    />
                                    <div className="landing-service-top">
                                        <span className="landing-service-icon" aria-hidden="true">
                                            <svg viewBox="0 0 32 32" fill="none">
                                                <path d="M16 4 7 17h7l-1 11 12-16h-8l2-8Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M5 7v5M2.5 9.5h5M26 22v5M23.5 24.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                        </span>
                                        <span className="landing-service-number">01</span>
                                    </div>
                                    <h3>{a.Name} </h3>
                                    <p> {a.Detail}</p>
                                    <div className="carepro-card-bottom"><strong>₹{a.Price} </strong>
                                        <Link to={`/booking/${a._id}`}>Book Now <span aria-hidden="true">↗</span></Link></div>
                                </article>

                            )
                        }

                    </div>
                </section>

                <section className="carepro-benefits" id="why-carepro" aria-labelledby="benefits-title">
                    <div className="carepro-section-heading">
                        <p className="landing-eyebrow">THE CAREPRO DIFFERENCE</p>
                        <h2 id="benefits-title">Good service. No guesswork.</h2>
                        <p>Thoughtful home care, from finding the right pro to getting the job done.</p>
                    </div>
                    <div className="carepro-benefit-grid">
                        <article className="carepro-benefit-card">
                            <span className="carepro-benefit-icon" aria-hidden="true">✓</span>
                            <h3>Verified Professionals</h3>
                            <p>Connect with service professionals selected for reliable home support.</p>
                        </article>
                        <article className="carepro-benefit-card">
                            <span className="carepro-benefit-icon" aria-hidden="true">₹</span>
                            <h3>Affordable Pricing</h3>
                            <p>See clear starting prices for popular services before you get started.</p>
                        </article>
                        <article className="carepro-benefit-card">
                            <span className="carepro-benefit-icon" aria-hidden="true">◷</span>
                            <h3>On-Time Service</h3>
                            <p>Choose a convenient time and make room in your day with less hassle.</p>
                        </article>
                        <article className="carepro-benefit-card">
                            <span className="carepro-benefit-icon" aria-hidden="true">↗</span>
                            <h3>Easy Booking</h3>
                            <p>Find the service you need and take the next step in just a few clicks.</p>
                        </article>
                    </div>
                </section>

                <section className="landing-how" id="how-it-works" aria-labelledby="how-title">
                    <div className="landing-how-heading">
                        <p className="landing-eyebrow">HOW CAREPRO WORKS</p>
                        <h2 id="how-title">Home help in three simple steps.</h2>
                        <p>From finding a service to getting it done, we keep things simple.</p>
                    </div>
                    <div className="landing-steps">
                        <article className="landing-step">
                            <span>01</span>
                            <h3>Choose Your Service</h3>
                            <p>Browse home services and pick the right help for your needs.</p>
                        </article>
                        <article className="landing-step">
                            <span>02</span>
                            <h3>Select Date and Time</h3>
                            <p>Choose a time that works for your schedule.</p>
                        </article>
                        <article className="landing-step">
                            <span>03</span>
                            <h3>Get Your Service Done</h3>
                            <p>Welcome your professional and get your home service taken care of.</p>
                        </article>
                    </div>
                </section>

                <section className="landing-cta" aria-labelledby="cta-title">
                    <div>
                        <p className="landing-eyebrow">YOUR HOME, IN GOOD HANDS</p>
                        <h2 id="cta-title">Need help fixing something at home?</h2>
                        <p className="carepro-cta-description">Find the right professional and make your home repairs stress-free.</p>
                    </div>
                    <a className="landing-button landing-button-primary" href="#services">
                        Explore Services <span aria-hidden="true">↗</span>
                    </a>
                    <span className="landing-cta-decoration" aria-hidden="true">✳</span>
                </section>

                <footer className="carepro-footer">
                    <div className="carepro-footer-inner">
                        <div className="carepro-footer-about">
                            <a className="landing-brand" href="#home" aria-label="CarePro home">
                                <span className="landing-brand-icon" aria-hidden="true">
                                    <svg viewBox="0 0 28 28" fill="none">
                                        <path d="M14 4v20M4 14h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                    </svg>
                                </span>
                                CarePro
                            </a>
                            <p>Trusted help for the everyday things that make a house feel like home.</p>
                        </div>
                        <div className="carepro-footer-column">
                            <h3>Quick Links</h3>
                            <a href="#home">Home</a>
                            <a href="#services">Services</a>
                            <a href="/login">My Bookings</a>
                            <a href="#why-carepro">About Us</a>
                        </div>
                        <div className="carepro-footer-column">
                            <h3>Our Services</h3>
                            <a href="#services">Plumbing</a>
                            <a href="#services">Electrical</a>
                            <a href="#services">AC Repair</a>
                            <a href="#services">Home Maintenance</a>
                        </div>
                        <div className="carepro-footer-column">
                            <h3>Contact Us</h3>
                            <a href="mailto:hello@carepro.example">hello@carepro.example</a>
                            <span>+91 XXXXX XXXXX</span>
                            <span>Serving your neighborhood</span>
                        </div>
                    </div>
                    <div className="carepro-footer-bottom">
                        <p>© 2026 CarePro. All rights reserved.</p>
                        <p>Made for happier homes.</p>
                    </div>
                </footer>
            </main>
        </>
    )
}
