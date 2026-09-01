const Collab = require("../../databases/model/tables/collabs.model");
const cloudinary = require("../../config/cloudinary");
const responses = require("../../messages/responses");

async function updateCollabService(req, res) {

    try {

        const id = req.params.id
        const collab = await Collab.findByPk(id)
        if(!collab){
            return res.status(responses.NOT_FOUND).json({
                success: false, 
                message: "Collaborateur introuvable"
            })
        }

        const updateData = { ...req.body }
        if (req.files?.image?.[0]) {
            if (collab.image?.public_id) {
                await cloudinary.uploader.destroy(collab.image.public_id)
            }
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "collabs"
            })
            updateData.image = {
                url: result.secure_url,
                public_id: result.public_id
            }
        }

        await collab.update(updateData)
        return res.status(responses.OK).json({
            success: true,
            message: "Collaborateur mis a jour avec succes",
            collab
        })
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateCollabService