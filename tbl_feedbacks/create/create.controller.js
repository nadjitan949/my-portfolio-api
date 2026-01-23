const responses = require("../../messages/responses")
const addFeedbackService = require("./create.service")

async function addFeedbackController(req, res) {

    try {

        await addFeedbackService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addFeedbackController