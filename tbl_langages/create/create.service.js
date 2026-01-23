const Langage = require("../../databases/model/tables/langages")
const responses = require("../../messages/responses")
const cloudinary = require("../../config/cloudinary")

async function addLanguageService(req, res) {

    try {

        const { name } = req.body
        const language = await Langage.findOne({ where: { name } })
        if (language) {
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Cette language existe deja"
            })
        }

        let uploadedImage = null
        if (req.files?.icone?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.icone[0].path, {
                folder: "languages"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }

        const newLanguage = await Langage.create({ ...req.body, icone: uploadedImage })
        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouveau language ajouté",
            newLanguage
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

module.exports = addLanguageService