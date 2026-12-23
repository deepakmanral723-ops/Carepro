import { useContext } from "react"
import { useEffect } from "react"
import { useState } from "react"
import { Context } from "./context"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { API_BASE_URL } from "../config"

export const Dashboard = () => {

    const [book, setbook] = useState([])
    const { userid } = useContext(Context)
    const { utype } = useContext(Context)
    const navigate = useNavigate()


    const show = async () => {
        const result = await fetch(`${API_BASE_URL}/api/getbooking`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setbook(res.data)
                // alert(res.msg)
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
    useEffect(() => {
        show()
    }, [])

    const update = async (id) => {
        const result = await fetch(`${API_BASE_URL}/api/bookingupdate/${id}`, {
            method: "put",
            body: JSON.stringify({ status: "Approve" }),
            headers: { "Content-type": "application/json" }
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                Swal.fire({
                    icon: "success",
                    title: "Order accepted",
                    text: res.msg,
                    confirmButtonColor: "#0f766e"
                })


            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Update failed",
                    text: "Unable to update this booking.",
                    confirmButtonColor: "#0f766e"
                })
            }
        }

    }
    const Rejectid = async (id) => {
        const confirmation = await Swal.fire({
            icon: "warning",
            title: "Reject this booking?",
            text: "This booking will be deleted.",
            showCancelButton: true,
            confirmButtonText: "Yes, reject it",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#0f766e"
        })

        if (!confirmation.isConfirmed) return

        const result = await fetch(`${API_BASE_URL}/api/deletebooking/${id}`, {
            method: "DELETE"
        })
        const res = await result.json()

        if (result.ok && res.statuscode === 1) {
            await show()
            Swal.fire({
                icon: "success",
                title: "Booking rejected",
                text: res.msg,
                confirmButtonColor: "#0f766e"
            })
        } else {
            Swal.fire({
                icon: "error",
                title: "Rejection failed",
                text: res.msg || "Unable to reject this booking.",
                confirmButtonColor: "#0f766e"
            })
        }
    }

    return (
        <>
            {utype === "Admin" ? <div className="admin-dashboard">
                <link rel="stylesheet" href="/assets/css/style.css" />

                <main className="admin-main" id="overview">


                    <div className="admin-content">
                        <section className="admin-welcome">
                            <div>
                                <div className="admin-date-label"><span></span> {new Date().toLocaleString("en-IN")}
                                </div>
                                <h1>Good morning, Jordan <span aria-hidden="true">✦</span></h1>
                                <p>Here’s what’s happening with your service business today.</p>
                            </div>
                            <button className="admin-primary-button" type="button">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                                Create work order
                            </button>
                        </section>



                        <section className="admin-order-panel" id="work-orders">
                            <div className="admin-order-heading">
                                <div>
                                    <span className="admin-section-kicker">REQUEST QUEUE</span>
                                    <h2>New service orders</h2>
                                    <p>Review incoming requests and choose which jobs to take.</p>
                                </div>
                                <span className="admin-pending-count"><i></i> {book.length} awaiting review</span>
                            </div>

                            <div className="admin-order-list">


                                {
                                    book.map((a, index) =>
                                        <article className="admin-order-card">
                                            <div className="admin-order-icon admin-order-icon-cooling" aria-hidden="true">{index + 1}</div>
                                            <div className="admin-order-details">
                                                <div className="admin-order-title-row"><h3> {a.Description} </h3><span className="admin-priority-tag">High priority</span></div>
                                                <p className="admin-order-customer"> {a.Name} <span>·</span> {a.Address}</p>
                                                <div className="admin-order-meta"><span>Request #FP-2048</span><span>{a.Date} – {a.Time}</span><span>Submitted 12 min ago</span></div>
                                            </div>
                                            <div className="admin-order-actions">
                                                <button className="admin-reject-button" type="button" onClick={() => Rejectid(a._id)}>Reject</button>
                                                <button className="admin-accept-button" type="button" onClick={() => update(a._id)}>Accept order</button>
                                            </div>
                                        </article>
                                    )
                                }


                            </div>
                        </section>

                        <footer className="admin-footer"><span>© 2026 FixPro Home Services. All rights reserved.</span><span><a href="#help">Privacy</a><a href="#help">Terms</a><a href="#help">Help</a></span></footer>
                    </div>
                </main>
            </div> : navigate("/")}
        </>
    )
}