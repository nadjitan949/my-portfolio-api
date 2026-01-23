const responses = require("../../messages/responses")
const allServicesService = require("./list.service")

async function allServicesController(req, res) {

    try {

        await allServicesService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allServicesController