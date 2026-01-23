const responses = require("../../messages/responses")
const updateReviewService = require("./update.service")

async function updateReviewController(req, res) {

    try {

        await updateReviewService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateReviewController