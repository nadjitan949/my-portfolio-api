const responses = require("../../messages/responses")
const detailInterestService = require("./details.service")

async function detailsInterestController(req, res) {

    try {

        await detailInterestService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsInterestController