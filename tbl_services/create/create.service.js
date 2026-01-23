const Service = require("../../databases/model/tables/sevices.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function addServiceService(req, res) {

    try {

        const { title } = req.body
        const service = await Service.findOne({ where: { title } })
        if (service) {
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Cet service existe deja"
            })
        }

        let uploadedImage = null
        if (req.files?.image?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "services"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }

        const newService = await Service.create({ ...req.body, image: uploadedImage })
        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouveau service crée avec succes",
            newService
        })


    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }

}

module.exports = addServiceService