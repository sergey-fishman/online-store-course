const {Type} = require('../models/models')
const ApiError = require('../error/apiError')
const isBlank = require('../validation/isBlank')

class TypeController {

    async create(req, res, next) {
        try {
            const {name} = req.body
            if (isBlank(name)) {
                return next(ApiError.badRequest('Type name is required'))
            }
            const type = await Type.create({name: name.trim()})
            return res.json(type)
        } catch (e) {
            if (e.name === 'SequelizeUniqueConstraintError') {
                return next(ApiError.badRequest('This type already exists'))
            }
            next(ApiError.internal('Failed to create type'))
        }
    }

    async getAll(req, res) {
        const types = await Type.findAll()
        return res.json(types)
    }
}

module.exports = new TypeController()