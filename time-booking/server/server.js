const express = require("express")
const mongoose = require('mongoose')

const authRouter = require('./authRouter')
const PORT = process.env.PORT || 5000
// const db_password = "12345"


const app = express()
app.use(express.json())
app.use("/auth", authRouter)

async function main() {

    try {
        await mongoose.connect(`mongodb+srv://vlad2004bil_db_user:12345@cluster0.3mehnec.mongodb.net/`)
        app.listen(PORT, () => console.log(`Listening port ${PORT}`))
    }
    catch (e) { console.log(e) }
}


main()