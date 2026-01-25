const Interest = require("../../databases/model/tables/interest.model")
const Service = require("../../databases/model/tables/sevices.model")
const responses = require("../../messages/responses")

async function addInterestService(req, res) {

    try {

        const { serviceId } = req.body
        const service = await Service.findByPk(serviceId)
        if(!service){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Service associé introuvable"
            })
        }

        const newInterest = await Interest.create(req.body)
        return res.status(responses.OK).json({
            success: true,
            message: `Merci de votre intérêt pour le service ${service.title}, nous vous recontacterons sous peu sur ${newInterest.media} : ${newInterest.contact}`,
            newInterest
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

module.exports = addInterestService