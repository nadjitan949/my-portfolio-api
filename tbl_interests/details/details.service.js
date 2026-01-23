const Interest = require("../../databases/model/tables/interest.model")
const Service = require("../../databases/model/tables/sevices.model")
const responses = require("../../messages/responses")

async function detailInterestService(req, res) {

    try {

        const id = req.params.id
        const interest = await Interest.findByPk(id,
            {
                include: { model: Service }
            }
        )
        if(!interest){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Ressource introuvable"
            })
        }

        await interest.update({ isOpen: true })
        return res.status(responses.OK).json({
            success: true,
            message: "Details",
            interest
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

module.exports = detailInterestService