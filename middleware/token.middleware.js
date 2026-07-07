const jwt = require('jsonwebtoken')

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'No token provided.',
            })
        }

        let token = authHeader
        if (authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1]
        }

        const decoded = jwt.verify(token, process.env.JWT_KEY)
        req.auth = decoded

        return next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Authorization failed.',
            error: error.message,
        })
    }
}
