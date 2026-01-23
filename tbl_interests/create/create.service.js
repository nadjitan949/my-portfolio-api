const Interest = require("../../databases/model/tables/interest.model")
const responses = require("../../messages/responses")

async function addInterestService(req, res) {

    try {

        const newInterest = await Interest.create(req.body)
        return res.status(responses.OK).json({
            success: true,
            message: "Votre requete a ete envoyé",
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