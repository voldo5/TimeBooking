const { Schema, model } = require("mongoose")

const Record = new Schema({
    date: { type: Date, required: true },
    project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    task: { type: String, required: true },
    effort: { type: Number, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    comment: { type: String },
})

module.exports = model("Record", Record)