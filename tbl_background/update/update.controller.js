const responses = require("../../messages/responses");
const updateBackgroundService = require("./update.service");

async function updateBackgroundController(req, res) {

    try {

        await updateBackgroundService(req, res)
        
    } catch (error) {
        console.error("Erreur Update: ", error);
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne lors de la mise à jour",
            error: error.message
        });
    }
    
}

module.exports = updateBackgroundController