const responses = require("../../messages/responses")
const deleteProjectService = require("./destroy.service")

async function deleteProjectController(req, res) {

    try {

        await deleteProjectService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteProjectController