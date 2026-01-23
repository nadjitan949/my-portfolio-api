const responses = require("../../messages/responses");
const allCollabService = require("./list.service");

async function allCollabController(req, res) {

    try {

        await allCollabService(req, res)
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allCollabController