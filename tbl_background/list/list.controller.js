const responses = require("../../messages/responses")
const allBackgroundService = require("./list.service")

async function allBackgroundController(req, res) {

    try {

        await allBackgroundService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allBackgroundController