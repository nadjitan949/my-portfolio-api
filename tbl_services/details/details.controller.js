const responses = require("../../messages/responses")
const detailsServiceService = require("./details.service")

async function detailsServiceController(req, res) {

    try {

        await detailsServiceService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsServiceController