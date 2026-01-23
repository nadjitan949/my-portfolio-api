const Message = require("../../databases/model/tables/messages.model")
const responses = require("../../messages/responses")

async function allMessagesService(req, res) {

    try {

        const messages = await Message.findAll({
            order: [["createdAt", "DESC"]]
        })

        if(messages.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun message reçus",
                messages 
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des messages",
            messages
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

module.exports = allMessagesService