const responses = require("../../messages/responses")
const updateProjectService = require("./update.service")

async function updateProjectController(req, res) {

    try {

        await updateProjectService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateProjectController