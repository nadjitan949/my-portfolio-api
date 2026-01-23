const Langage = require("../../databases/model/tables/langages")
const responses = require("../../messages/responses")
const cloudinary = require("../../config/cloudinary")

async function deleteLanguageService(req, res) {

    try {

        const id = req.params.id
        const language = await Langage.findByPk(id)
        if (!language) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Language introuvable"
            })
        }

        let icone = language.icone
        if (icone?.public_id) {
            await cloudinary.uploader.destroy(icone.public_id)
        }

        await language.destroy()
        return res.status(responses.OK).json({
            success: true,
            message: "Language suppprimé"
        })

    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }

}

module.exports = deleteLanguageService