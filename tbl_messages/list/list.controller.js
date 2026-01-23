const responses = require("../../messages/responses")
const allMessagesService = require("./list.service")

async function allMessageController(req, res) {

    try {
        
        await allMessagesService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allMessageController