const responses = require("../../messages/responses")
const detailsReviewService = require("./details.service")

async function detailsReviewController(req, res) {

    try {

        await detailsReviewService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}