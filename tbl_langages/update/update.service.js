const Langage = require("../../databases/model/tables/langages")
const responses = require("../../messages/responses")
const cloudinary = require("../../config/cloudinary")

async function updateLanguagesService(req, res) {

    try {

        const id = req.params.id
        const languages = await Langage.findByPk(id)
        if(!languages){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Language introuvable"
            })
        }

        const updateData = { ...req.body }
        if (req.files?.icone?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.icone[0].path, {
                folder: "languages"
            })
            updateData.icone = {
                url: result.secure_url,
                public_id: result.public_id
            }
        }

        await languages.update(updateData)
        return res.status(responses.OK).json({
            success: true,
            message: "Language mis à jour",
            languages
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

module.exports = updateLanguagesService