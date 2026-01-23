const Service = require("../../databases/model/tables/sevices.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function updateServiceService(req, res) {

    try {

        const id = req.params.id
        const service = await Service.findByPk(id)
        if (!service) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Service introuvable"
            })
        }

        let uploadedImage = null
        if (req.files?.image?.[0]) {
            if (service.image?.public_id) {
                await cloudinary.uploader.destroy(service.image.public_id)
            }
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "services"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }

        await service.update({ ...req.body, image: uploadedImage })
        return res.status(responses.OK).json({
            success: true,
            message: "Service mis a jour",
            service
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

module.exports = updateServiceService