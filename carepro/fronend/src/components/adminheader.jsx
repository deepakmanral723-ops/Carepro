import { useNavigate } from "react-router-dom"

export const Admin = () => {
    const navigate=useNavigate()

    const remove = () => {
        localStorage.clear()
        navigate("/login")
       
    }
    return (
        <header className="carepro-navbar" aria-label="Admin header">
            <link rel="stylesheet" href="/assets/css/style.css" />
            <div className="carepro-navbar-inner">
                <a className="landing-brand" href="/dashboard" aria-label="FixPro admin dashboard">
                    <span className="landing-brand-icon" aria-hidden="true">
                        <svg viewBox="0 0 28 28" fill="none">
                            <path d="M14 4v20M4 14h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    </span>
                    CarePro
                </a>

                <nav className="carepro-nav-links" aria-label="Admin navigation">
                    <a className="carepro-nav-active" href="/dashboard">Dashboard</a>
                    <a href="#work-orders">Work Orders</a>
                    <a href="/services">Services</a>
                    
                    <a href="#analytics">Analytics</a>
                </nav>

                <div className="carepro-nav-links">
                    <button className="carepro-nav-login" type="button" onClick={remove} >Login / Profile <span aria-hidden="true">↗</span></button>
                    <button className="carepro-nav-login" type="button">Admin <span aria-hidden="true">⌄</span></button>
                </div>
            </div>
        </header>
    )
}
