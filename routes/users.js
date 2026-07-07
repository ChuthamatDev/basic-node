var express = require('express')
var router = express.Router()
var userSchema = require('../modules/users.model')
const multer = require('multer')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const tokenMiddleware = require('../middleware/token.middleware')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/image')
    },
    filename: function (req, file, cb) {
        cb(null, new Date().getTime() + '_' + file.originalname)
    },
})

const upload = multer({ storage: storage })

/* GET users listing. */
router.get('/', tokenMiddleware, async function (req, res, next) {
    try {
        let users = await userSchema.find({})

        let token = await jwt.sign({ foo: 'bar' }, 'key_node_2026')
        console.log(token)

        res.status(200).send({
            success: true,
            message: 'Successfully',
            data: users,
        })

    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
})

/* POST users listing. */
router.post(
    '/',
    tokenMiddleware,
    upload.single('image'),
    async function (req, res, next) {
        try {
            let { name, age, email, phone, password } = req.body
            let imagePath = req.file ? req.file.path : null

            const user = new userSchema({
                name: name,
                age: age,
                email: email,
                phone: phone,
                image: imagePath,
                password: await bcrypt.hash(password, 10),
            })

            let token = await jwt.sign({ foo: 'bar' }, 'key_node_2026')

            await user.save()
            res.status(201).send({
                success: true,
                message: 'Created user success',
                data: user,
                token: token,
            })
        } catch (error) {
            res.status(500).send({ message: error.message })
        }
    }
)

/* PUT users listing. */
router.put('/:id', tokenMiddleware, async function (req, res, next) {
    try {
        let { id } = req.params

        let { name, age, email, phone } = req.body
        let user = await userSchema.findByIdAndUpdate(
            id,
            {
                name: name,
                age: age,
                email: email,
                phone: phone,
            },
            { new: true }
        )

        res.status(200).send({
            success: true,
            message: 'Updated user success',
            data: user,
        })
    } catch (error) {
        res.status(500).send(error)
    }
})

/* DELETE users listing. */
router.delete('/:id', tokenMiddleware, async function (req, res, next) {
    try {
        let { id } = req.params

        let user = await userSchema.findByIdAndDelete(id)

        res.status(204).send()
    } catch (error) {
        res.status(500).send(error)
    }
})

module.exports = router
