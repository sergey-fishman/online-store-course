const {Brand} = require('../models/models')
const ApiError = require('../error/apiError')
const isBlank = require('../validation/isBlank')

class BrandController {

    async create(req, res, next) {
        try {
            const {name} = req.body
            if (isBlank(name)) {
                return next(ApiError.badRequest('Brand name is required'))
            }
            const brand = await Brand.create({name: name.trim()})
            return res.json(brand)
        } catch (e) {
            if (e.name === 'SequelizeUniqueConstraintError') {
                return next(ApiError.badRequest('This brand already exists'))
            }
            next(ApiError.internal('Failed to create brand'))
        }
    }

    async getAll(req, res) {
        const brands = await Brand.findAll()
        return res.json(brands)
    }
}

module.exports = new BrandController()