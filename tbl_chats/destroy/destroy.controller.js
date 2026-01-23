const responses = require("../../messages/responses")
const deleteChatsService = require("./destroy.service")

async function deleteChatsController(req, res) {

    try {

        await deleteChatsService(req, res)
        
    } catch (error) {
        console.log("Erreur chatService: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }
    
}

module.exports = deleteChatsController