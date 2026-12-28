const ApiError = require('../error/apiError')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {User, Basket} = require('../models/models')
const {normalizeEmail, isValidEmail, isValidPassword} = require('../validation/userRules')

const generateJwt = (id, email, role) => {
    return jwt.sign(
        {id, email, role},
        process.env.SECRET_KEY,
        {expiresIn: '24h'}
    );
};

class UserController {

    async registration(req, res, next) {
        try {
            const {password, acceptTerms} = req.body;
            const email = normalizeEmail(req.body.email);
            if (!isValidEmail(email)) {
                return next(ApiError.badRequest('Invalid email'))
            }
            if (!isValidPassword(password)) {
                return next(ApiError.badRequest('The password does not meet the requirements'))
            }
            if (acceptTerms !== true) {
                return next(ApiError.badRequest('You must accept the terms'))
            }
            const candidate = await User.findOne({where: {email}})
            if (candidate) {
                return next(ApiError.badRequest("User already exists"))
            }
            const hashPassword = await bcrypt.hash(password, 5)
            const user = await User.create({email, role: 'USER', password: hashPassword})
            const basket = await Basket.create({userId: user.id})
            const token = generateJwt(user.id, user.email, user.role)
            return res.json({token})
        } catch (e) {
            next(ApiError.internal('Registration failed'))
        }
    }

    async login(req, res, next) {
        try {
            const {password} = req.body;
            const email = normalizeEmail(req.body.email)
            if (!email || typeof password !== 'string' || !password) {
                return next(ApiError.badRequest('Email and password are required'))
            }
            const user = await User.findOne({where: {email}})
            if (!user) {
                return next(ApiError.badRequest("User not found"))
            }
            let comparePassword = await bcrypt.compareSync(password, user.password)
            if (!comparePassword) {
                return next(ApiError.badRequest("Password is incorrect"))
            }
            const token = generateJwt(user.id, user.email, user.role)
            return res.json({token})
        } catch (e) {
            next(ApiError.internal('Login failed'))
        }
    }

    async check(req, res) {
        const token = generateJwt(req.user.id, req.user.email, req.user.role)
        return res.json({token})
    }
}

module.exports = new UserController()