const Interest = require("../../databases/model/tables/interest.model")
const Service = require("../../databases/model/tables/sevices.model")
const responses = require("../../messages/responses")

async function allInterestService(req, res) {

    try {

        const interests = await Interest.findAll({
            order: [["createdAt", "DESC"]],
            include: {
                model: Service
            }
        })
        if(interests.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun intéressé",
                interests
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des produits",
            interests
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

module.exports = allInterestService