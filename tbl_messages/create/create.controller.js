const responses = require("../../messages/responses")
const sendMessageService = require("./create.service")

async function sendMessageController(req, res) {

    try {

        await sendMessageService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = sendMessageController