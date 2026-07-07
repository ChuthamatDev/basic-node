const mongoose = require('mongoose')
const { Schema } = mongoose

const authSchema = new Schema(
    {
        username: { type: String },
        password: { type: String },
        role: { type: String, enum: ['admin', 'user'], default: 'user' },
    },
    {
        timestamps: true,
    }
)

module.exports = mongoose.model('auth', authSchema)
