const responses = require("../../messages/responses")
const allLanguagesService = require("./list.service")

async function allLanguagesController(req, res) {

    try {

        await allLanguagesService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allLanguagesController