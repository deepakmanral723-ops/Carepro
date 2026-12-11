const mongoose = require("mongoose")
const cors = require("cors")
const express = require("express")
const multer = require("multer")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const fs = require("node:fs")
const dns = require("node:dns")
const path = require("node:path")
const key = "HfbGgG"

const envPath = path.join(__dirname, ".env")
if (fs.existsSync(envPath)) {
    process.loadEnvFile(envPath)
}

if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(",").map(server => server.trim()))
}

const app = express()
const allowedOrigins = [
    "https://carepro-two.vercel.app",
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true)
            return
        }
        callback(new Error("Origin not allowed by CORS"))
    }
}))
app.use(express.json())

const uploadDirectory = path.join(__dirname, "..", "fronend", "public", "uploads")
fs.mkdirSync(uploadDirectory, { recursive: true })
app.use("/uploads", express.static(uploadDirectory))

const picture = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, uploadDirectory) },
    filename: (req, file, cb) => { cb(null, Date.now() + "-" + file.originalname) }
})
const upload = multer({ storage: picture })




const Register = mongoose.Schema(
    {
        Firstname: String,
        Lastname: String,
        Email: String,
        Phone: Number,
        Password: String,
       
        Usertype: String
    }
)
const Registermodel = mongoose.model("Registers", Register, "Registers")
app.post("/api/register", upload.none(), async (req, res) => {

    const hash = bcrypt.hashSync(req.body.password, 10)
    const exist = await Registermodel.findOne({ Email: req.body.email })

    if (exist) {
        res.send({ statuscode: 2, msg: "email already used" })
    }
    else {
        const result = await Registermodel({
            Firstname: req.body.fname,
            Lastname: req.body.lname,
            Email: req.body.email,
            Phone: req.body.phone,
            Password: hash,
           
            Usertype: "User"
        })
        if (result) {
            const response = await result.save()
            if (response) {
                res.send({ statuscode: 1, msg: "user register" })
            }
            else {
                res.send({ statuscode: 0, msg: "error in register model" })
            }
        }
    }



})

app.post("/api/login", upload.none(), async (req, res) => {

    const result = await Registermodel.findOne({ Email: req.body.email })
    const cpass = bcrypt.compareSync(req.body.password, result.Password)

    if (result) {

        if (cpass === true) {
            let token = jwt.sign({
                id: result._id, email: result.Email, utype: result.Usertype
            }, key, { expiresIn: "1h" })

            res.send({ statuscode: 1, msg: "login sucess", data: result, jwttoken: token })
        }
        else {
            res.send({ statuscode: 0, msg: "password not matched" })
        }
    }
    else {
        alert(res.send({ statuscode: 0, msg: "no user found" }))
    }
})

const Service = mongoose.Schema({
    Name: String,
    Detail: String,
    Price: Number,
    Simg: String,
    Userid: String
})
const Servicemodel = mongoose.model("Services", Service, "Services")
app.post("/api/addservice", upload.single("pic"), async (req, res) => {
    const result = await Servicemodel({
        Name: req.body.name,
        Detail: req.body.detail,
        Price: req.body.price,
        Simg: req.file.filename,
        Userid: req.body.userid
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "services upload" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in servicesmodels" })
        }
    }
})
app.get("/api/getservices", async (req, res) => {
    const result = await Servicemodel.find()
    if (result) {
        res.send({ statuscode: 1, msg: "service get", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "error in services get" })
    }
})
app.get("/api/getservicesbyid/:id", async (req, res) => {
    const result = await Servicemodel.findOne({ _id: req.params.id })
    if (result) {
        res.send({ statuscode: 1, msg: "service get", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "error in services get" })
    }
})
const Booking = mongoose.Schema({
    Serviceid: String,
    Userid: String,
    Name: String,
    Phone: String,
    Address: String,
    Date: Date,
    Time: String,
    Description: String,
    Price: Number,
    Status: {
        type: String,
        default: "Pending"
    }
})

const Bookingmodel = mongoose.model(
    "Bookings",
    Booking,
    "Bookings"
)
app.post("/api/booking", upload.none(), async (req, res) => {
    const result = await Bookingmodel({
        Userid: req.body.userid,
        Serviceid: req.body.serviceid,
        Name: req.body.name,
        Phone: req.body.phone,
        Address: req.body.address,
        Date: req.body.date,
        Time: req.body.time,
        Description: req.body.description,
        Price: req.body.price,
        Status: "Pending"
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "form submitted" })
        }
        else {
            res.send({
                statuscode: 0, msg: "error in booking"
            })
        }
    }
})
app.get("/api/getbooking", upload.none(), async (req, res) => {
    const result = await Bookingmodel.find()
    if (result) {

        res.send({ statuscode: 1, msg: "service", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "error in get services" })
    }
})
app.put("/api/bookingupdate/:id", upload.none(), async (req, res) => {
    const result = await Bookingmodel.updateOne(
        { _id: req.params.id }, {
        $set:
            { Status: req.body.status }
    }
    )

    if (result.modifiedCount > 0) {
        res.send({ statuscode: 1, msg: "updated" })

    }
    else {
        res.send({ statuscode: 0 })
    }
})
app.get("/api/mybooking/:id", upload.none(), async (req, res) => {
    const result = await Bookingmodel.find({ Userid: req.params.id })
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "your booking" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in mybooking" })
    }
})

const startServer = async () => {
    if (!process.env.MONGODB_URI) {
        console.error("MONGODB_URI is not set. Configure it before starting the backend.")
        process.exitCode = 1
        return
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("database connect")
        const port = process.env.PORT || 9000
        app.listen(port, () => {
            console.log(`server running on port ${port}`)
        })
    } catch (error) {
        console.error("MongoDB connection failed:", error.message)
        process.exitCode = 1
    }
}

startServer()

