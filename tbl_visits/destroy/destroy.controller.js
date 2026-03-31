const responses = require("../../messages/responses")
const deleteVisitService = require("./destroy.service")

async function deleteVisitController(req, res) {

    try {

        await deleteVisitService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }
    
}

module.exports = deleteVisitController