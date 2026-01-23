const cloudinary = require("../../config/cloudinary") 
const Feedback = require("../../databases/model/tables/feedbacks.model")
const responses = require("../../messages/responses")

async function deleteFeedbackService(req, res) {

    try {

        const id = req.params.id
        const feedback = await Feedback.findByPk(id)
        if (!feedback) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Temoignage introuvable"
            })
        }

        // 2️⃣ Supprime l'image sur Cloudinary si elle existe
        if (feedback.image?.public_id) {
            await cloudinary.uploader.destroy(feedback.image.public_id)
        }

        await feedback.destroy()
        return res.status(responses.OK).json({
            success: true,
            message: "Avis supprime avec succes"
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

module.exports = deleteFeedbackService