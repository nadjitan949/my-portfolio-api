const Interest = require("../../databases/model/tables/interest.model")
const responses = require("../../messages/responses")

async function deleteInterestService(req, res) {

    try {

        const id = req.params.id
        const interest = await Interest.findByPk(id)
        if(!interest){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Ressource introuvable"
            })
        }

        await interest.destroy()
        return res.status(responses.OK).json({
            success: true,
            message: "Ressource supprimé avec success"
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

module.exports = deleteInterestService