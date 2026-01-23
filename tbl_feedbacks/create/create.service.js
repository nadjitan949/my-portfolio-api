const cloudinary = require("../../config/cloudinary") 
const Feedback = require("../../databases/model/tables/feedbacks.model")
const responses = require("../../messages/responses")

async function addFeedbackService(req, res) {

    try {

        let uploadedImage = null
        if (req.files?.image?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "feedbacks"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }


        const newFeedback = await Feedback.create({
            ...req.body,
            image: uploadedImage // champ image dans ta table
        })

        const url = newFeedback.image.url
        return res.status(responses.CREATED).json({
            success: true,
            message: "Avis ajouté avec succes",
            newFeedback,
            url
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

module.exports = addFeedbackService