import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Context } from "./context"
import Swal from "sweetalert2"
import { API_BASE_URL } from "../config"

export const Booking = () => {
    const { userid } = useContext(Context)
    const { id } = useParams()
    const [service, setservice] = useState({})
    const navigate = useNavigate()

    useEffect(() => {
        if (!userid) {
            Swal.fire({
                icon: "warning",
                title: "Please log in",
                text: "You need to log in before booking a service.",
                confirmButtonColor: "#0f766e"
            })
            navigate("/login")
        }
    }, [userid, navigate])

    if (!userid) {
        return null
    }



    const [name, setname] = useState("")
    const [phone, setphone] = useState("")
    const [address, setaddress] = useState("")
    const [date, setdate] = useState("")
    const [time, settime] = useState("")

    const [description, setdescription] = useState("")


    const Store = async () => {
        const result = await fetch(`${API_BASE_URL}/api/getservicesbyid/${id}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setservice(res.data)
            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Service unavailable",
                    text: res.data,
                    confirmButtonColor: "#0f766e"
                })
            }
        }

    }
    useEffect(() => {
        if (id) {
            Store()
        }
    }, [id])


    const bookingdata = async () => {
        if (
            name.trim() === "" ||
            phone.trim() === "" ||
            address.trim() === "" ||
            date === "" ||
            time === "" ||
            description.trim() === ""
        ) {
            Swal.fire({
                icon: "warning",
                title: "Please fill every field",
                text: "Name, phone, address, date, time, and description are required.",
                confirmButtonColor: "#0f766e"
            })
            return
        }

        const data = new FormData()
        data.append("userid", userid)
        data.append("serviceid", service.Name)
        data.append("name", name)
        data.append("phone", phone)
        data.append("address", address)
        data.append("date", date)
        data.append("time", time)
        data.append("description", description)
        data.append("price", service.Price)


        const result = await fetch(`${API_BASE_URL}/api/booking`, {

            method: "post",
            body: data
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                Swal.fire({
                    icon: "success",
                    title: "Booking confirmed",
                    text: res.msg,
                    confirmButtonColor: "#0f766e"
                })
                navigate("/mybooking")
            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Booking failed",
                    text: res.msg,
                    confirmButtonColor: "#0f766e"
                })
            }
        }

    }


    return (
        <>
            <link rel="stylesheet" href="/assets/css/style.css" />
            <main className="booking-page">
                <section className="booking-layout" aria-labelledby="booking-title">
                    <div className="booking-main">
                        <a className="booking-back" href="/">← Back to services</a>
                        <header className="booking-heading">
                            <span className="booking-eyebrow">CAREPLUS HOME SERVICES</span>
                            <h1 id="booking-title">Book your service</h1>
                            <p>Share a few details and choose a time that works for you.</p>
                        </header>

                        <form className="booking-form">
                            <section className="booking-section" aria-labelledby="contact-title">
                                <div className="booking-section-heading">
                                    <span>01</span>
                                    <h2 id="contact-title">Your details</h2>
                                </div>
                                <div className="booking-fields booking-fields-two">
                                    <label className="booking-field">
                                        <span>Full name</span>
                                        <input onChange={(e) => setname(e.target.value)} type="text" name="Name" placeholder="e.g. Alex Morgan" autoComplete="name" required />
                                    </label>
                                    <label className="booking-field">
                                        <span>Phone number</span>
                                        <input onChange={(e) => setphone(e.target.value)} type="tel" name="Phone" placeholder="+91 98765 43210" autoComplete="tel" required />
                                    </label>
                                </div>
                                <label className="booking-field">
                                    <span>Service address</span>
                                    <textarea onChange={(e) => setaddress(e.target.value)} name="Address" rows="2" placeholder="House number, street, city" autoComplete="street-address" required />
                                </label>
                            </section>

                            <section className="booking-section" aria-labelledby="schedule-title">
                                <div className="booking-section-heading">
                                    <span>02</span>
                                    <h2 id="schedule-title">Schedule your visit</h2>
                                </div>
                                <div className="booking-fields booking-fields-two">
                                    <label className="booking-field">
                                        <span>Preferred date</span>
                                        <input onChange={(e) => setdate(e.target.value)} type="date" name="Date" required />
                                    </label>
                                    <label className="booking-field">
                                        <span>Preferred time</span>
                                        <select onChange={(e) => settime(e.target.value)} name="Time" defaultValue="" required>
                                            <option value="" disabled>Select a time</option>
                                            <option value="08:00">8:00 AM</option>
                                            <option value="10:00">10:00 AM</option>
                                            <option value="12:00">12:00 PM</option>
                                            <option value="14:00">2:00 PM</option>
                                            <option value="16:00">4:00 PM</option>
                                            <option value="18:00">6:00 PM</option>
                                            <option value="20:00">8:00 PM</option>
                                        </select>
                                    </label>
                                </div>
                                <label className="booking-field">
                                    <span>Describe the work</span>
                                    <textarea onChange={(e) => setdescription(e.target.value)} name="Description" rows="3" placeholder="Tell us a little more about what you need." required />
                                </label>
                            </section>

                            <button onClick={bookingdata} className="booking-submit" type="button">
                                Confirm booking <span aria-hidden="true">→</span>
                            </button>
                        </form>
                    </div>

                    <aside className="booking-aside" aria-label="Booking information">
                        <div className="booking-aside-icon" aria-hidden="true">✳</div>
                        <span className="booking-aside-eyebrow">BOOKING SUMMARY</span>
                        <h2>{service.Name}</h2>
                        <label className="booking-field booking-price-field">
                            <span>Service price</span>
                            <div className="booking-price-input">
                                <span>₹ {service.Price}</span>

                            </div>
                        </label>
                        <div className="booking-status">
                            <span className="booking-status-dot" />
                            <span>Status</span>
                            <strong>Pending</strong>
                        </div>
                        <div className="booking-aside-note">
                            <span aria-hidden="true">✓</span>
                            <p>Your booking request will be reviewed before your appointment is confirmed.</p>
                        </div>
                    </aside>
                </section>
            </main>
        </>
    )
}