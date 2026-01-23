const responses = require("../../messages/responses")
const detailsChatService = require("./details.service")

async function detailChatController(req, res) {

    try {

        await detailsChatService(req, res)
        
    } catch (error) {
        console.log("Erreur chatService: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }
    
}

module.exports = detailChatController