import { useContext, useState } from "react"
import { Context } from "./context"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { API_BASE_URL } from "../config"

export const Servics = () => {

    const [name, setname] = useState("")
    const [detail, setdetail] = useState("")
    const [price, setprice] = useState("")
    const [simg, setsimg] = useState("")
    const { userid } = useContext(Context)
    const navigate = useNavigate()
    const { utype } = useContext(Context)

    const Store = async () => {
        const data = new FormData()
        data.append("name", name)
        data.append("detail", detail)
        data.append("price", price)
        data.append("pic", simg)
        data.append("userid", userid)

        const result = await fetch(`${API_BASE_URL}/api/addservice`, {
            method: "post",
            body: data
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                Swal.fire({
                    icon: "success",
                    title: "Service added",
                    text: "The new service has been added successfully.",
                    confirmButtonColor: "#0f766e"
                })
                navigate("/")

            }
            else {
                Swal.fire({
                    icon: "error",
                    title: "Unable to add service",
                    text: res.msg,
                    confirmButtonColor: "#0f766e"
                })
            }
        }
    }

    return (
        <>
            <link rel="stylesheet" href="/assets/css/style.css" />
            {
                utype==="Admin"?<main className="service-page">
                <section className="service-card" aria-labelledby="service-title">
                    <div className="service-card-heading">
                        <span className="service-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                        </span>
                        <span className="service-eyebrow">SERVICE CATALOG</span>
                        <h1 id="service-title">Add a service</h1>
                        <p>Add a name and a photo to introduce a service to your customers.</p>
                    </div>

                    <form
                        className="service-form"
                        onSubmit={(event) => {
                            event.preventDefault()
                            Store()
                        }}
                    >
                        <label className="service-field" htmlFor="service-name">
                            <span>Service name</span>
                            <input
                                onChange={(a) => setname(a.target.value)}
                                id="service-name"
                                name="serviceName"
                                type="text"
                                placeholder="e.g. Home cleaning"
                                autoComplete="off"
                                required
                            />
                        </label>

                        <label className="service-field" htmlFor="service-description">
                            <span>Description</span>
                            <textarea
                                onChange={(a) => setdetail(a.target.value)}
                                id="service-description"
                                name="serviceDescription"
                                placeholder="Describe what this service includes"
                                rows="1"
                                required
                            />
                        </label>

                        <label className="service-field" htmlFor="service-price">
                            <span>Price</span>
                            <input
                                onChange={(a) => setprice(a.target.value)}
                                id="service-price"
                                name="servicePrice"
                                type="number"
                                placeholder="e.g. 500"
                                min="0"
                                step="0.01"
                                required
                            />
                        </label>

                        <label className="service-field" htmlFor="service-image">
                            <span>Service image</span>
                            <input
                                onChange={(a) => setsimg(a.target.files[0])}
                                id="service-image"
                                name="serviceImage"
                                type="file"
                                accept="image/*"
                                required
                            />
                            <small>Choose an image file to represent this service.</small>
                        </label>

                        <button className="service-submit" type="submit">Submit service</button>
                        <p className="service-status" role="status" aria-live="polite">

                        </p>
                    </form>
                </section>
            </main>:navigate("/")
            }
        </>
    )
}
