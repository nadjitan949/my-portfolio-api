const responses = require("../../messages/responses")
const addProjectService = require("./create.service")

async function addProjectController(req, res) {

    try {

        await addProjectService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addProjectController