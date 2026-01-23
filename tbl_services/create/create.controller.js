const responses = require("../../messages/responses")
const addServiceService = require("./create.service")

async function addServiceController(req, res) {

    try {

        await addServiceService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addServiceController