const responses = require("../../messages/responses")
const deleteMessageService = require("./destroy.service")

async function deleteMessageController(req, res) {

    try {

        await deleteMessageService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteMessageController