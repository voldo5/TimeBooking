const { Schema, model } = require("mongoose")

const User = new Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: { type: Schema.Types.ObjectId, ref: 'Role', required: true },
    deputyOf: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    projects: [{ type: Schema.Types.ObjectId, ref: 'Project', default: [] }],
    projectAdmin: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    team: [{ type: Schema.Types.ObjectId, ref: 'User', default: [] }],
    disabled: { type: Boolean, default: false }
})

module.exports = model("User", User)