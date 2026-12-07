import { Hero } from "./hero"
import { Route, Routes } from "react-router-dom"
import { Register } from "./register"
import { Login } from "./login"
import { Servics } from "./servics"
import { Booking } from "./booking"
import { Dashboard } from "./dashboard"
import { Mybooking } from "./mybooking"
import { Admin } from "./adminheader"
import { Aboutus } from "./aboutus"

export const Rout = () => {



    return (
        <>
            <Routes>
                <Route path="/" element={<Hero></Hero>}></Route>
                <Route path="/register" element={<Register></Register>}></Route>
                <Route path="/login" element={<Login></Login>}></Route>
                <Route path="/services" element={<Servics></Servics>}></Route>
                <Route path="/booking/:id" element={<Booking></Booking>}></Route>
                <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
                <Route path="/mybooking" element={<Mybooking />}></Route>
                <Route path="/admin" element={<Admin></Admin>}></Route>
                <Route path="/about" element={<Aboutus />}></Route>
            </Routes>

        </>
    )
}