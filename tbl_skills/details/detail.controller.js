const responses = require("../../messages/responses")
const detailsSkillService = require("./details.service")

async function detailsSkillController(req, res) {

    try {

        await detailsSkillService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsSkillController