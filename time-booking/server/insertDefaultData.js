const { generateRecords } = require("./utils/generateRecords")

const Record = require("./models/Record")
const User = require("./models/User")
const Role = require("./models/Role")

const bcrypt = require("bcryptjs")


async function insertDefaultData(recordCount = 50) {
    try {
        const roles = await Role.find()
        if (roles.length < 2 || !roles) {
            const userRole = new Role({ value: "User" })
            const adminRole = new Role({ value: "Admin" })
            await userRole.save()
            await adminRole.save()
            console.log("Default admin and user roles inserted")
        }

        const users = await User.find()
        if (users.length === 0 || !users) {
            const userRole = await Role.findOne({ value: "Admin" })
            const hashPassword = bcrypt.hashSync(`123`, 7);
            const defaultUser = new User({ username: "Admin", password: hashPassword, role: userRole.value })
            await User.insertOne(defaultUser)
            console.log("Default admin user inserted")
        }

        const records = await Record.find()
        if (records.length === 0 || !records) {
            const adminRole = new Role({ value: "Admin" })
            const defaultData = generateRecords(recordCount, adminRole.value)
            await Record.insertMany(defaultData)
            console.log("Default records inserted")
        }
    }
    catch (e) {
        console.log({ message: "Inserting default data failed", error: e.message })
    }

}

module.exports = {
    insertDefaultData,
}