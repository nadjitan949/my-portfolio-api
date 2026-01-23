const responses = require("../../messages/responses")
const detailsLanguageService = require("./details.service")

async function detailsLanguageController(req, res) {

    try {

        await detailsLanguageService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsLanguageController