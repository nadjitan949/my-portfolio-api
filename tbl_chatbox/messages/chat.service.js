const askGroq = require("../../bot/askGroq")
const Chatbox = require("../../databases/model/tables/chats.model")
const responses = require("../../messages/responses")

async function chatService(req, res) {
    try {
        const { message, sessionId } = req.body

        const result = await askGroq(message, sessionId)

        await Chatbox.create({
            sessionId: sessionId ? sessionId : result.sessionId,
            question: message,
            response: result.response
        })

        return res.status(responses.OK).json({
            success: true,
            response: result.response, 
            sessionId: result.sessionId,
        })
        
    } catch (error) {
        console.log("Erreur chatService: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }
}

module.exports = chatService
