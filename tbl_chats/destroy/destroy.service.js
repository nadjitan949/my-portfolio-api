const Chatbox = require("../../databases/model/tables/chats.model")
const responses = require("../../messages/responses")

async function deleteChatsService(req, res) {

    try {

        const sessionId = req.params.sessionId
        const chats = await Chatbox.findAll({ where: { sessionId } })
        if(chats.length === 0){
            return res.status(responses.OK).json({
                success: false,
                message: "Aucun message dans cette section",
                chats
            })
        }

        await Chatbox.destroy({ where: { sessionId } })
        return res.status(responses.OK).json({
            success: true,
            message: "Chats supprimé avec succes",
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

module.exports = deleteChatsService