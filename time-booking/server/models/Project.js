const { Schema, model } = require("mongoose")

const Project = new Schema({
    name: { type: String, required: true, unique: true },
})

module.exports = model("Project", Project)
