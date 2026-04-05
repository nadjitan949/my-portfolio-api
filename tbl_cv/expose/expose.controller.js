const responses = require("../../messages/responses")
const exposeCvService = require("./expose.service")

async function exposeCvController(req, res) {

    try {

        await exposeCvService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = exposeCvController