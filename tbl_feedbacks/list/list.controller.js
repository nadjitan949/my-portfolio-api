const responses = require("../../messages/responses")
const allFeedbackService = require("./list.service")

async function allFeedbackController(req, res) {

    try {

        await allFeedbackService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allFeedbackController