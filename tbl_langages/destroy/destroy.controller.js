const responses = require("../../messages/responses")
const deleteLanguageService = require("./destroy.service")

async function deleteLanguageController(req, res) {

    try {

        await deleteLanguageService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }
    
}

module.exports = deleteLanguageController