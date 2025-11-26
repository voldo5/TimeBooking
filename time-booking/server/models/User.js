// export const users = [
//     {
//         id: 1, username: "Admin", password: "123", role: roles.admin
//     },
//     {
//         id: 2, username: "Vlad", password: "123", role: roles.user
//     }
// ]

const { Schema, model } = require("mongoose")

const User = new Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, unique: true, required: true },
    role: { type: String, ref: 'Role' }
})

module.exports = model("User", User)