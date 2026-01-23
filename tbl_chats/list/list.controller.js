const responses = require("../../messages/responses")
const trackChatService = require("./list.service")

async function trackChatController(req, res) {

    try {

        await trackChatService(req, res)
        
    } catch (error) {
        console.log("Erreur chatService: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }
    
}

module.exports = trackChatController