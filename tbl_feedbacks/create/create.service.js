const cloudinary = require("../../config/cloudinary")
const Feedback = require("../../databases/model/tables/feedbacks.model")
const responses = require("../../messages/responses")

const DEFAULT_AVATAR = "https://res.cloudinary.com/dndpjhfm1/image/upload/v1769275993/8380015_qklxw6.jpg"

async function addFeedbackService(req, res) {
    try {
        let image = DEFAULT_AVATAR

        if (req.files?.image?.[0]) {
            const result = await cloudinary.uploader.upload(
                req.files.image[0].path,
                { folder: "feedbacks" }
            )

            image = {
                url: result.secure_url,
                public_id: result.public_id
            }
        }

        const newFeedback = await Feedback.create({
            ...req.body,
            image
        })

        return res.status(responses.CREATED).json({
            success: true,
            message: "Avis ajouté avec succès",
            newFeedback,
            url: typeof image === "string" ? image : image.url
        })

    } catch (error) {
        console.log("Erreur:", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }
}

module.exports = addFeedbackService
