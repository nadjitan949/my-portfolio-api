const Skill = require("../../databases/model/tables/skills.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function updateSkillService(req, res) {

    try {

        const id = req.params.id
        const skill = await Skill.findByPk(id)
        if (!skill) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Comptetance introuvable"
            })
        }

        const updateData = { ...req.body }
        if (req.files?.image?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "skills"
            })
            updateData.image = {
                url: result.secure_url,
                public_id: result.public_id
            }
        }

        await skill.update(updateData)
        return res.status(responses.OK).json({
            success: true,
            message: "Skills mis a jour",
            skill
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

module.exports = updateSkillService