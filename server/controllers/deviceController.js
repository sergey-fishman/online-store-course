const uuid = require('uuid')
const path = require('path')
const {Device, DeviceInfo, Type, Brand} = require('../models/models')
const ApiError = require('../error/apiError')
const isBlank = require('../validation/isBlank')

class DeviceController {

    async create(req, res, next) {
        try {
            const {name, price, brandId, typeId, info} = req.body;
            const {img} = req.files?.img
            const priceNumber = Number(price)

            // 1. Сначала проверяем всё и только потом сохраняем
            if (isBlank(name)) {
                return next(ApiError.badRequest('Device name is required'))
            }
            if (!Number.isInteger(priceNumber) || priceNumber < 1 || priceNumber > 99999) {
                return next(ApiError.badRequest('Price must be a whole number from 1 to 99999'))
            }
            if (!Number.isInteger(Number(typeId)) || !await Type.findByPk(Number(typeId))) {
                return next(ApiError.badRequest('Please choose an existing type'))
            }
            if (!Number.isInteger(Number(brandId)) || !await Brand.findByPk(Number(brandId))) {
                return next(ApiError.badRequest('Please choose an existing brand'))
            }
            if (!img?.mimetype?.startsWith('image/'))
                return next(ApiError.badRequest('An image is required'))

            let items
            try {
                items = info ? JSON.parse(info) : []
            } catch {
                return next(ApiError.badRequest('Invalid device info format'))
            }
            if (!Array.isArray(items) || items.some(i => isBlank(i?.title) || isBlank(i?.description))) {
                return next(ApiError.badRequest('Fill in every title and description'))
            }

            // 2. Сохраняем
            const fileName = uuid.v4() + ".jpg"
            const device = await Device.create({
                name: name.trim(), price: priceNumber, brandId, typeId, img: fileName
            })
            await img.mv(path.resolve(__dirname, '..', 'static', fileName))
            await DeviceInfo.bulkCreate(items.map(i => ({
                title: i.title.trim(),
                description: i.description.trim(),
                deviceId: device.id
            })))

            return res.json(device);

        } catch (e) {
            if (e.name === 'SequelizeUniqueConstraintError') {
                return next(ApiError.badRequest('A device with this name already exists'))
            }
            next(ApiError.internal('Failed to create device'))
        }
    }

    async getAll(req, res) {
        let {brandId, typeId, limit, page} = req.query;
        page = page || 1;
        limit = limit || 9;
        let offset = page * limit - limit;
        let devices;

        if (!brandId && !typeId) {
            devices = await Device.findAndCountAll({limit, offset});
        }
        if (brandId && !typeId) {
            devices = await Device.findAndCountAll({where: {brandId}, limit, offset})
        }
        if (!brandId && typeId) {
            devices = await Device.findAndCountAll({where: {typeId}, limit, offset})
        }
        if (brandId && typeId) {
            devices = await Device.findAndCountAll({where: {brandId, typeId}, limit, offset})
        }

        return res.json(devices);
    }

    async getOne(req, res, next) {
        try {
            const {id} = req.params;
            const device = await Device.findOne(
                {
                    where: {id},
                    include: [{model: DeviceInfo, as: 'info'}]
                }
            )
            if (!device) {
                return next(ApiError.notFound('Device not found'))
            }
            return res.json(device)
        } catch (e) {
            next(ApiError.internal('Failed to load device'))
        }
    }
}

module.exports = new DeviceController()