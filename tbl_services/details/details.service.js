const Service = require("../../databases/model/tables/sevices.model")
const responses = require("../../messages/responses")

async function detailsServiceService(req, res) {

    try {

        const id = req.params.id
        const service = await Service.findByPk(id)
        if(!service){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Service introuvable"
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Detail du service",
            service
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

module.exports = detailsServiceService