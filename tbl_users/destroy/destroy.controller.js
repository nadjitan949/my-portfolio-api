const responses = require("../../messages/responses")
const deleteUserService = require("./destroy.service")

async function deleteUserController(req, res) {

    try {

        await deleteUserService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteUserController