const responses = require("../../messages/responses");
const detailsCollabService = require("./details.service");

async function detailsCollabController(req, res) {

    try {

        await detailsCollabService(req, res)
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsCollabController