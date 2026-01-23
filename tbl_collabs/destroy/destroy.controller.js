const responses = require("../../messages/responses");
const deleteCollabService = require("./destroy.service");

async function deleteCollabController(req, res) {

    try {

        await deleteCollabService(req, res)
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteCollabController