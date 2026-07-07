var express = require('express')
var router = express.Router()
var authSchema = require('../modules/auth.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

router.post('/resigter', async function (req, res) {
    try {
        let { username, password, role } = req.body

        const user = new authSchema({
            username: username,
            password: await bcrypt.hash(password, 10),
            role: role || 'user',
        })

        await user.save()

        res.status(201).json({
            success: true,
            message: 'Register success',
            data: { _id: user._id, username: user.username, role: user.role },
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.post('/login', async function (req, res) {
    try {
        let { username, password } = req.body

        const user = await authSchema.findOne({ username })
        if (!user)
            return res.status(401).json({ message: 'Invalid credentials.' })

        const comparehash = await bcrypt.compare(password, user.password)
        if (!comparehash)
            return res.status(401).json({ message: 'Invalid credentials.' })

        const token = jwt.sign(
            { _id: user.id, username: user.username, role: user.role },
            process.env.JWT_KEY,
            { expiresIn: '1d' }
        )

        res.json({
            success: true,
            message: 'Login success',
            token: token,
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router
