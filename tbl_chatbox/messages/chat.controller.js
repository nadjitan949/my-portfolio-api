const responses = require("../../messages/responses")
const chatService = require("./chat.service")

async function chatController(req, res) {

    try {

        await chatService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = chatController