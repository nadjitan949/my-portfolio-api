const Collab = require("../../databases/model/tables/collabs.model");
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

        await collab.update(req.body)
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