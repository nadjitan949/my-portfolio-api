const responses = require("../../messages/responses")
const updateFeedbackService = require("./update.service")

async function updateFeedbackController(req, res) {

    try {

        await updateFeedbackService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateFeedbackController