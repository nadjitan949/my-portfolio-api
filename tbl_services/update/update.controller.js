const responses = require("../../messages/responses")
const updateServiceService = require("./update.service")

async function updateServiceController(req, res) {

    try {

        await updateServiceService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateServiceController