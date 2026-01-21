const express = require("express")
const mongoose = require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')
require('dotenv').config();

const serverRouter = require('./routers/serverRouter')
const { insertDefaultData } = require("./insertDefaultData")

const PORT = process.env.PORT || 5000
const dbUrl = process.env.MONGO_URI
const clientUrl = process.env.FRONTEND_URL

const app = express()

app.use(cookieParser());
app.use(express.json())
app.use(cors({
    origin: `${clientUrl}` || 'https://yourdomain.com',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use("/server", serverRouter) 


async function main() {

    try {
        await mongoose.connect(`${dbUrl}`)
        await insertDefaultData(150)
        app.listen(PORT, () => console.log(`Listening port ${PORT}`)) 
    }
    catch (e) { console.log(e) }
}


main()