const responses = require("../../messages/responses")
const detailsBackgroundService = require("./detail.service")

async function detailBackgroundController(req, res) {

    try {

        await detailsBackgroundService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailBackgroundController