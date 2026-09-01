const Collab = require("../../databases/model/tables/collabs.model");
const cloudinary = require("../../config/cloudinary");
const responses = require("../../messages/responses");

async function deleteCollabService(req, res) {

    try {

        const id = req.params.id
        const collab = await Collab.findByPk(id)
        if(!collab){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Collaborateur introuvable"
            })
        }

        if (collab.image?.public_id) {
            await cloudinary.uploader.destroy(collab.image.public_id)
        }

        await collab.destroy()

        return res.status(responses.OK).json({
            success: false,
            message: "Collaborateur supprime avec succes",
        })
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteCollabService