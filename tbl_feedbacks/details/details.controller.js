const responses = require("../../messages/responses")
const detailsFeedBackService = require("./details.service")

async function detailsFeedbackController(req, res) {

    try {

        await detailsFeedBackService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsFeedbackController