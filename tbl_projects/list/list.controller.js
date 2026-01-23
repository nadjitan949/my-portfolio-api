const responses = require("../../messages/responses")
const allProjectService = require("./list.service")

async function allProjectController(req, res) {

    try {

        await allProjectService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allProjectController