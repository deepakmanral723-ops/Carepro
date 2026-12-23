const mongoose = require("mongoose")
const cors = require("cors")
const express = require("express")
const multer = require("multer")
const cloudinary = require("cloudinary").v2
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dns = require("node:dns")
const path = require("node:path")
const key = "HfbGgG"

const envPath = path.join(__dirname, ".env")
if (process.env.NODE_ENV !== "production" && require("node:fs").existsSync(envPath)) {
    process.loadEnvFile(envPath)
}

if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(",").map(server => server.trim()))
}

const app = express()
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})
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

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype?.startsWith("image/")) cb(null, true)
        else cb(new Error("Please upload an image file."))
    }
})

const uploadImageToCloudinary = (buffer) => new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
        { folder: "carepro/services", resource_type: "image" },
        (error, result) => error ? reject(error) : resolve(result)
    )
    stream.end(buffer)
})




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


    if (result) {
        const cpass = bcrypt.compareSync(req.body.password, result.Password)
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
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        return res.status(503).send({ statuscode: 0, msg: "Cloudinary is not configured on the server." })
    }
    if (!req.file) return res.status(400).send({ statuscode: 0, msg: "A service image is required." })

    try {
        const image = await uploadImageToCloudinary(req.file.buffer)
        const service = await Servicemodel.create({
            Name: req.body.name,
            Detail: req.body.detail,
            Price: req.body.price,
            Simg: image.secure_url,
            Userid: req.body.userid
        })
        res.send({ statuscode: 1, msg: "services upload", data: service })
    } catch (error) {
        console.error("Service image upload failed:", error.message)
        res.status(500).send({ statuscode: 0, msg: "Unable to upload service image." })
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

    const exist = await Bookingmodel.findOne({
        Serviceid: req.body.serviceid,
        Userid: req.body.userid
    })
    if (exist) {
        res.send({ statuscode: 2, msg: "service alerday added" })
    }
    else {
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

app.delete("/api/deletebooking/:id", upload.none(), async (req, res) => {
    const result = await Bookingmodel.deleteOne({ _id: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "booking delete" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in delete booking" })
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

