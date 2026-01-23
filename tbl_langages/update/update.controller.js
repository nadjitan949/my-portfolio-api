const responses = require("../../messages/responses")
const updateLanguagesService = require("./update.service")

async function updateLanguagesController(req, res) {

    try {

        await updateLanguagesService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateLanguagesController