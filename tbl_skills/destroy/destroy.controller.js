const responses = require("../../messages/responses")
const deleteSkillService = require("./destroy.service")

async function deleteSkillController(req, res) {

    try {

        await deleteSkillService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteSkillController