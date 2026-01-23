const Chatbox = require("../../databases/model/tables/chats.model");
const responses = require("../../messages/responses");

async function trackChatService(req, res) {
    try {
        const chats = await Chatbox.findAll({
            order: [["createdAt", "ASC"]] // optionnel mais recommandé
        })

        if (chats.length === 0) {
            return res.status(responses.OK).json({
                success: true,
                message: "Aucune conversation à ce jour avec le chat",
                chats: []
            })
        }

        // 🔥 Regroupement par sessionId
        const groupedChats = chats.reduce((acc, chat) => {
            const { sessionId, question, response, createdAt } = chat

            if (!acc[sessionId]) {
                acc[sessionId] = {
                    sessionId,
                    messages: []
                }
            }

            acc[sessionId].messages.push({
                question,
                response,
                createdAt
            })

            return acc
        }, {})

        // convertir l'objet en tableau
        const result = Object.values(groupedChats);

        return res.status(responses.OK).json({
            success: true,
            message: "Conversations regroupées par session",
            chats: result
        })

    } catch (error) {
        console.log("Erreur chatService:", error);
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue"
        })
    }
}

module.exports = trackChatService
