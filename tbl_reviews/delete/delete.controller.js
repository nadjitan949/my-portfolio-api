const responses = require("../../messages/responses")
const deleteReviewService = require("./delete.service")

async function deleteReviewController(req, res) {

    try {

        await deleteReviewService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteReviewController