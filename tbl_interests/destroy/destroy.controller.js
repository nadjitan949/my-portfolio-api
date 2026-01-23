const responses = require("../../messages/responses")
const deleteInterestService = require("./destroy.service")

async function deleteInterestController(req, res) {

    try {

        await deleteInterestService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteInterestController