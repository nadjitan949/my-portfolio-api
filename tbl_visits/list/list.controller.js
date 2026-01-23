const responses = require("../../messages/responses")
const allVisitsService = require("./list.service")

async function allVisitsController(req, res) {

    try {

        await allVisitsService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }
    
}

module.exports = allVisitsController