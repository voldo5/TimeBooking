const { Schema, model } = require("mongoose")

const Project = new Schema({
    name: { type: String, required: true, unique: true },
    disabled: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    projectAdmin: { type: Schema.Types.ObjectId, ref: 'User', default: null },
})

module.exports = model("Project", Project)
 