const Skill = require("../../databases/model/tables/skills.model")
const responses = require("../../messages/responses")

async function detailsSkillService(req, res) {

    try {

        const id = req.params.id
        const skill = await Skill.findByPk(id)
        if(!skill){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Compétance introuvable"
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Detail conpetance",
            skill
        })
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsSkillService