const Visit = require("../../databases/model/tables/visits.model")
const responses = require("../../messages/responses")

async function deleteVisitService(req, res) {

    try {

        const id = req.params.id
        const visit = await Visit.findByPk(id)

        if(!visit) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Visite introuvable"
            })
        }

        await visit.destroy()

        return res.status(responses.OK).json({
            success: true,
            message: "Visite supprimé avec success"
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

module.exports = deleteVisitService