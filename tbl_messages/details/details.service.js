const Message = require("../../databases/model/tables/messages.model")
const responses = require("../../messages/responses")

async function detailsMessageService(req, res) {

    try {

        const id = req.params.id
        const objectMessage = await Message.findByPk(id)
        if(!objectMessage){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Message introuvable"
            })
        }

        await objectMessage.update({ isOpened: true })

        return res.status(responses.OK).json({
            success: true,
            message: "Detail du message",
            objectMessage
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

module.exports = detailsMessageService