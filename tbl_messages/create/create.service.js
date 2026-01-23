const Message = require("../../databases/model/tables/messages.model")
const responses = require("../../messages/responses")

async function sendMessageService(req, res) {

    try {

        const newMessage = await Message.create(req.body)
        return res.status(responses.OK).json({
            success: true,
            message: "Message envoyé",
            newMessage
        })
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = sendMessageService