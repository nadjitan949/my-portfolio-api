const responses = require("../../messages/responses")
const allReviewsService = require("./list.service")

async function allReviewsController(req, res) {

    try {

        await allReviewsService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allReviewsController