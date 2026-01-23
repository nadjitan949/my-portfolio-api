const Service = require("../../databases/model/tables/sevices.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function deleteServiceService(req, res) {

    try {

        const id = req.params.id
        const service = await Service.findByPk(id)
        if (!service) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Service introuvable"
            })
        }

        if (service.image?.public_id) {
            await cloudinary.uploader.destroy(service.image.public_id)
        }

        await service.destroy()
        return res.status(responses.OK).json({
            success: true,
            message: "Service supprimée avec succes"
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

module.exports = deleteServiceService