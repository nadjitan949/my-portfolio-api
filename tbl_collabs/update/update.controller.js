const responses = require("../../messages/responses");
const updateCollabService = require("./update.service");

async function updateCollabController(req, res) {

    try {

        await updateCollabService(req, res)
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateCollabController