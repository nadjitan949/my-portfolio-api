const responses = require("../../messages/responses")
const addLanguageService = require("./create.service")

async function addLanguagesController(req, res) {

    try {

        await addLanguageService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addLanguagesController