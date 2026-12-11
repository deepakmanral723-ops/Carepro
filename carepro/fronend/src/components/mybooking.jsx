import { useContext, useEffect, useState } from "react"
import { Context } from "./context"
import Swal from "sweetalert2"
import { API_BASE_URL } from "../config"

export const Mybooking = () => {

    const [order, setorder] = useState([])
    const { userid } = useContext(Context)

    const bookingdetails = async () => {
        const result = await fetch(`${API_BASE_URL}/api/mybooking/${userid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setorder(res.data)
               
            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Unable to load bookings",
                    text: res.msg,
                    confirmButtonColor: "#0f766e"
                })
            }
        }
    }
    useEffect(() => { bookingdetails() }, [userid])




    return (
        <>
            <link rel="stylesheet" href="/assets/css/style.css" />
            <main className="my-bookings-page">
                <div className="my-bookings-shell">
                   

                    <section className="my-bookings-intro" aria-labelledby="my-bookings-title">
                        <div>
                            <span className="my-bookings-eyebrow">YOUR CAREPLUS ACCOUNT</span>
                            <h1 id="my-bookings-title">My bookings</h1>
                            <p>Keep track of your home services and appointment updates.</p>
                        </div>
                        <div className="my-bookings-count">
                            <span className="my-bookings-count-icon" aria-hidden="true">▦</span>
                            <span><strong>{order.length}</strong><small>Total bookings</small></span>
                        </div>
                    </section>

                    <div className="my-bookings-content">
                        <section className="my-bookings-list" aria-labelledby="upcoming-title">
                            <div className="my-bookings-section-heading">
                                <div>
                                    <h2 id="upcoming-title">Upcoming &amp; recent</h2>
                                    <p>Your service requests in one place</p>
                                </div>
                                <span className="my-bookings-result-count">{order.length} bookings</span>
                            </div>

                            {
                                order.map((a) =>
                                    <article className="my-booking-card" key={a._id}>
                                        <div className="my-booking-card-top">
                                            <div className="my-booking-service">
                                                <span className="my-booking-service-icon my-booking-service-icon-air" aria-hidden="true">❄</span>
                                                <div>
                                                    <span className="my-booking-id">BOOKING #CP-2481</span>
                                                    <h3>{a.Serviceid}</h3>
                                                </div>
                                            </div>
                                            <span className="my-booking-status my-booking-status-pending">
                                                <span aria-hidden="true" />{a.Status}
                                            </span>
                                        </div>

                                        <div className="my-booking-details">
                                            <div><span className="my-booking-detail-icon" aria-hidden="true">▦</span><span><small>Preferred date</small><strong>{a.Date}</strong></span></div>
                                            <div><span className="my-booking-detail-icon" aria-hidden="true">◷</span><span><small>Preferred time</small><strong>{a.Time}</strong></span></div>
                                            <div><span className="my-booking-detail-icon" aria-hidden="true">₹</span><span><small>Estimated price</small><strong>₹ {a.Price}</strong></span></div>
                                        </div>


                                        <p className="my-booking-update"><span aria-hidden="true">i</span> We’ll update your booking here once it’s confirmed.</p>
                                    </article>
                                )
                            }


                        </section>

                        <aside className="my-bookings-aside" aria-label="Booking help">
                            <div className="my-bookings-aside-icon" aria-hidden="true">✳</div>
                            <span className="my-bookings-aside-eyebrow">NEED A HAND?</span>
                            <h2>We’re here to help</h2>
                            <p>Have a question about a booking? Our support team is happy to help.</p>
                            <a className="my-bookings-help-link" href="mailto:support@careplus.com">Contact support <span aria-hidden="true">→</span></a>
                            <div className="my-bookings-aside-divider" />
                            <div className="my-bookings-tip">
                                <span aria-hidden="true">i</span>
                                <p>Booking status is updated as your service request moves through each step.</p>
                            </div>
                        </aside>
                    </div>

                    <footer className="my-bookings-footer">CarePlus <span>·</span> Home care, made simple.</footer>
                </div>
            </main>
        </>
    )
}
