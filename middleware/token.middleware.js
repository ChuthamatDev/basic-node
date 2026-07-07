const jwt = require('jsonwebtoken')

module.exports = (req, res, next) => {
    try {
        // const authHeader = req.headers.authorization
        // if (!authHeader)
        //     return res.status(401).json({
        //         message: 'No token provided.',
        //     })

        const token = req.headers.authorization
        // console.log(token)
        // if (!token) return res.status(401).json({ message: 'Invalid token.' })

        const decoded = jwt.verify(token, process.env.JWT_KEY)
        req.auth = decoded

        return next()
    } catch (error) {
        return res.status(401).json({
            message: 'Authorization failed.',
            error: error.message,
        })
    }
}
