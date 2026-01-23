const responses = require("../../messages/responses");
const updateUserService = require("./update.service");

async function updateUserController(req, res) {

    try {

        await updateUserService(req, res)
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateUserController