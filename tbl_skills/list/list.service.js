const Category = require("../../databases/model/tables/categories.model")
const Skill = require("../../databases/model/tables/skills.model")
const responses = require("../../messages/responses")

async function allSkillsService(req, res) {

    try {

        const skills = await Skill.findAll({order: [["createdAt", "DESC"]], include: {model: Category}})
        if(skills.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucune compétance ajoute",
                skills
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des skills",
            skills
        })

    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }

}

module.exports = allSkillsService