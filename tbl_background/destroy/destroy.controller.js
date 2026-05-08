const responses = require("../../messages/responses")
const deleteBackgroundService = require("./destroy.service")

async function deleteBackgroundController(req, res) {

    try {

        await deleteBackgroundService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteBackgroundController