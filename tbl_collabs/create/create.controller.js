const responses = require("../../messages/responses")
const addCollabService = require("./create.service")

async function addCollabController(req, res) {

    try {

        await addCollabService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addCollabController