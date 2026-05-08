const responses = require("../../messages/responses")
const createBackgroundService = require("./create.service")

async function createBackgroundController(req, res) {

    try {

        await createBackgroundService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = createBackgroundController