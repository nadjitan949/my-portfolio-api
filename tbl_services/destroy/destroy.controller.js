const responses = require("../../messages/responses")
const deleteServiceService = require("./destroy.service")

async function deleteServiceController(req, res) {

    try {

        await deleteServiceService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteServiceController