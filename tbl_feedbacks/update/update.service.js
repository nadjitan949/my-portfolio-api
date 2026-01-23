const responses = require("../../messages/responses")
const cloudinary = require("../../config/cloudinary")
const Feedback = require("../../databases/model/tables/feedbacks.model")

async function updateFeedbackService(req, res) {

    try {

        const id = req.params.id
        const feedback = await Feedback.findByPk(id)
        if (!feedback) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Temoignage introuvable"
            })
        }

        let uploadedImage = null
        if (req.files?.image?.[0]) {
            if (feedback.image?.public_id) {
                await cloudinary.uploader.destroy(feedback.image.public_id)
            }
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "feedbacks"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }

        await feedback.update({ ...req.body, image: uploadedImage })

        return res.status(responses.OK).json({
            success: true,
            message: "Temoignage mis a jour",
            feedback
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

module.exports = updateFeedbackService