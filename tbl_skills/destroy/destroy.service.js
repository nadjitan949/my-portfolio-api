const responses = require("../../messages/responses")
const cloudinary = require("../../config/cloudinary")
const Skill = require("../../databases/model/tables/skills.model")

async function deleteSkillService(req, res) {

    try {

        const id = req.params.id
        const skill = await Skill.findByPk(id)
        if(!skill){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Compétance introuvable"
            })
        }

        if (skill.image?.public_id) {
            await cloudinary.uploader.destroy(skill.image.public_id)
        }

        await skill.destroy()
        return res.status(responses.OK).json({
            success: true,
            message: "Skill supprimé"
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

module.exports = deleteSkillService