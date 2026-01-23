const responses = require("../../messages/responses")
const detailsMessageService = require("./details.service")

async function detailMessageController(req, res) {

    try {

        await detailsMessageService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailMessageController