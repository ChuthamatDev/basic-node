module.exports = (req, res, next) => {
    if (req.auth && req.auth.role === 'admin') {
        return next()
    }
    return res.status(403).json({
        success: false,
        message: 'Access denied. Admins only.',
    })
}
