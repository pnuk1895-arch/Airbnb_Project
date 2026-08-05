const express = require("express")
const dotenv = require("dotenv")
const mongoose = require("mongoose")
const userRoute = require("./routes/userRoutes")
const hostRoute = require("./routes/hostRoutes")
const cors = require("cors")
const cookieParser = require("cookie-parser");

dotenv.config()
const app = express()

app.use(cors(
            {
                origin: process.env.frontend_url,
                credentials: true,
            }
        )) //it will not allow the request comming from other any address instead of it
app.use(express.json())

app.use(cookieParser())
//meddleware registration
app.use(userRoute)

app.use(hostRoute)


async function mongoDB() {
    try {
        
        await mongoose.connect(process.env.mongoDB_Cloud)
        console.log("mongoDB connected successfully")
        app.listen(process.env.PORT, () => {
            console.log("server is listening at ", process.env.PORT)
        })// it will create HTTP server
    } catch (error) {
        console.log(`error while connected to mongoDB ${error}`)
    }
}
mongoDB()