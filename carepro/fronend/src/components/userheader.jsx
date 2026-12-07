import { useLocation, useNavigate } from "react-router-dom"

export const Userhead = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const remove = () => {
        localStorage.clear()
        navigate("/login")
    }
    return (
        <>
            <link rel="stylesheet" href="/assets/css/style.css" />
            <nav className="carepro-navbar" aria-label="Main navigation">
                <div className="carepro-navbar-inner">
                    <a className="landing-brand" href="/" aria-label="CarePro home">
                        <span className="landing-brand-icon" aria-hidden="true">
                            <svg viewBox="0 0 28 28" fill="none">
                                <path d="M14 4v20M4 14h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                        </span>
                        CarePro
                    </a>
                    <div className="carepro-nav-links">
                        <a href="/">Home</a>
                        <a href="/#services">Services</a>
                        <a href="/mybooking">My Bookings</a>
                        <a className={location.pathname === "/about" ? "carepro-nav-active" : ""} href="/about">About Us</a>
                    </div>
                    <button className="carepro-nav-login" type="button" onClick={remove} >Login / Profile <span aria-hidden="true">↗</span></button>
                </div>
            </nav>

        </>
    )
}