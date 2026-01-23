const Chatbox = require("../../databases/model/tables/chats.model")
const responses = require("../../messages/responses")

async function detailsChatService(req, res) {

    try {

        const sessionId = req.params.sessionId
        const chats = await Chatbox.findAll({ where: {sessionId} })
        if(chats.length === 0) {
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun message pour cette session"
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des messages",
            chats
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

module.exports = detailsChatService