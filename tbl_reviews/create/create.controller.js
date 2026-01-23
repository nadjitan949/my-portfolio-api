const responses = require("../../messages/responses")
const addReviewService = require("./create.service")

async function addReviewController(req, res) {

    try {

        await addReviewService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addReviewController