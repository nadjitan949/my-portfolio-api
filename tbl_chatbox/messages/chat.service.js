const askGroq = require("../../bot/askGroq")
const responses = require("../../messages/responses")

async function chatService(req, res) {
    try {
        const { message, sessionId } = req.body // récupère le message + sessionId (si fourni)

        // Appel à askGroq avec mémoire temporaire
        const result = await askGroq(message, sessionId)

        return res.status(responses.OK).json({
            success: true,
            response: result.response, // la réponse du chatbot
            sessionId: result.sessionId // renvoie le sessionId pour continuer la conversation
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
