const responses = require("../../messages/responses")
const detailsProjectService = require("./details.service")

async function detailsProjectController(req, res) {

    try {

        await detailsProjectService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsProjectController