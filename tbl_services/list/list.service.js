const Interest = require("../../databases/model/tables/interest.model")
const Service = require("../../databases/model/tables/sevices.model")
const responses = require("../../messages/responses")

async function allServicesService(req, res) {

    try {

        const services = await Service.findAll({
            order: [["createdAt", "DESC"]],
            include: {
                model: Interest
            }
        })
        if(services.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucune service enregistrer",
                services
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des services",
            services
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

module.exports = allServicesService