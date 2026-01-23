const responses = require("../../messages/responses")
const deleteFeedbackService = require("./destroy.service")

async function deleteFeedbackController(req, res) {

    try {

        await deleteFeedbackService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteFeedbackController