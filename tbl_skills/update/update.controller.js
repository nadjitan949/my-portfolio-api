const responses = require("../../messages/responses")
const updateSkillService = require("./update.service")

async function updateSkillController(req, res) {

    try {

        await updateSkillService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }
    
}

module.exports = updateSkillController