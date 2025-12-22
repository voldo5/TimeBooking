const { Schema, model } = require("mongoose")

const Task = new Schema({
    name: { type: String, required: true, unique: true },
})

module.exports = model("Task", Task)
