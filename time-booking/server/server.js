const express = require("express")
const mongoose = require('mongoose')
require('dotenv').config();

const serverRouter = require('./serverRouter')
const PORT = process.env.PORT || 5000
const dbUrl = process.env.MONGO_URI


const app = express()
app.use(express.json())
app.use("/server", serverRouter)

async function main() {

    try {
        await mongoose.connect(`${dbUrl}`)
        app.listen(PORT, () => console.log(`Listening port ${PORT}`))
    }
    catch (e) { console.log(e) }
}


main()