const responses = require("../../messages/responses")
const allSkillsService = require("./list.service")

async function allSkillsController(req, res) {

    try {

        await allSkillsService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }
    
}

module.exports = allSkillsController