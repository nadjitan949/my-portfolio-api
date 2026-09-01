const Collab = require("../../databases/model/tables/collabs.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function addCollabService(req, res) {

    try {

        const { link } = req.body
        const collab = await Collab.findOne({ where: { link } })
        if(collab){
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Cet url appartient dej a un autre utilisateur"
            })
        }

        let uploadedImage = null
        if (req.files?.image?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "collabs"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }

        const newCollab = await Collab.create({ ...req.body, image: uploadedImage })

        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouveau collaborateur ajoute",
            newCollab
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

module.exports = addCollabService