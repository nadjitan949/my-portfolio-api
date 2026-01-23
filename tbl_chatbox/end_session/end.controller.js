const responses = require("../../messages/responses")
const endSessionService = require("./end.service")

async function endSessionController(req, res) {

    try {

        await endSessionService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = endSessionController