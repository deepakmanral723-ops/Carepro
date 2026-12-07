export const Aboutus = () => {
    return (
        <>
            <link rel="stylesheet" href="/assets/css/style.css" />
            <main className="carepro-about">
                <section className="carepro-about-hero" aria-labelledby="about-title">
                    <div className="carepro-about-hero-copy">
                        <p className="carepro-about-eyebrow"><span /> ABOUT CAREPRO</p>
                        <h1 id="about-title">Making home care feel <em>simple.</em></h1>
                        <p className="carepro-about-description">
                            CarePro brings dependable professionals and everyday home services together,
                            so repairs, installations and maintenance feel easier for every household.
                        </p>
                        <a className="carepro-about-button" href="/#services">
                            Explore our services <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                    <div className="carepro-about-hero-image">
                        <img
                            src="/uploads/1796441447642-pexels-thampapon-otavorn-580937347-17018103.jpg"
                            alt="CarePro professional providing home service"
                        />
                        <div className="carepro-about-image-stat">
                            <strong>4.9/5</strong>
                            <span>Customer care rating</span>
                        </div>
                    </div>
                </section>

                <section className="carepro-about-story" aria-labelledby="story-title">
                    <div className="carepro-about-story-image">
                        <img
                            src="/uploads/1796441903143-Relaxed%20Plumber%20Fixes%20a%20Leak.png"
                            alt="Professional plumber completing trusted home maintenance"
                        />
                    </div>
                    <div className="carepro-about-story-copy">
                        <p className="carepro-about-eyebrow">WHO WE ARE</p>
                        <h2 id="story-title">Helpful people, thoughtful service.</h2>
                        <p>
                            We started CarePro with a straightforward idea: finding the right person
                            to look after your home should not be stressful. Our platform helps you
                            discover skilled professionals, choose a convenient time and keep every
                            booking organized.
                        </p>
                        <p>
                            Every service is designed around clear communication, responsible work
                            and a better experience from first request to final visit.
                        </p>
                    </div>
                </section>

                <section className="carepro-about-values" aria-labelledby="values-title">
                    <div className="carepro-about-section-heading">
                        <p className="carepro-about-eyebrow">WHAT GUIDES US</p>
                        <h2 id="values-title">Built on trust and care.</h2>
                    </div>
                    <div className="carepro-about-value-grid">
                        <article>
                            <span aria-hidden="true">01</span>
                            <h3>Trust First</h3>
                            <p>We keep the experience clear, respectful and dependable at every step.</p>
                        </article>
                        <article>
                            <span aria-hidden="true">02</span>
                            <h3>Quality Work</h3>
                            <p>We connect homes with professionals who take pride in doing the job right.</p>
                        </article>
                        <article>
                            <span aria-hidden="true">03</span>
                            <h3>Easy Service</h3>
                            <p>Simple booking and useful support help you spend less time worrying.</p>
                        </article>
                    </div>
                </section>

                <section className="carepro-about-stats" aria-label="CarePro highlights">
                    <div><strong>1,500+</strong><span>Services completed</span></div>
                    <div><strong>25+</strong><span>Service professionals</span></div>
                    <div><strong>98%</strong><span>Customer satisfaction</span></div>
                    <div><strong>7 Days</strong><span>Service support</span></div>
                </section>

                <section className="carepro-about-cta" aria-labelledby="about-cta-title">
                    <div>
                        <p className="carepro-about-eyebrow">A HOME IN GOOD HANDS</p>
                        <h2 id="about-cta-title">Ready to get something fixed?</h2>
                    </div>
                    <a className="carepro-about-button" href="/#services">
                        Find a service <span aria-hidden="true">↗</span>
                    </a>
                </section>

                <footer className="carepro-footer">
                    <div className="carepro-footer-inner">
                        <div className="carepro-footer-about">
                            <a className="landing-brand" href="/" aria-label="CarePro home">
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
                            <a href="/">Home</a>
                            <a href="/#services">Services</a>
                            <a href="/mybooking">My Bookings</a>
                            <a href="/about">About Us</a>
                        </div>
                        <div className="carepro-footer-column">
                            <h3>Our Services</h3>
                            <a href="/#services">Plumbing</a>
                            <a href="/#services">Electrical</a>
                            <a href="/#services">AC Repair</a>
                            <a href="/#services">Home Maintenance</a>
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