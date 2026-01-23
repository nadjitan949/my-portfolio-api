const Skill = require("../../databases/model/tables/skills.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function addSkillService(req, res) {

    try {

        const { name } = req.body
        const skill = await Skill.findOne({ where: { name } })
        if (skill) {
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Cett comptetence existe deja"
            })
        }

        let uploadedImage = null
        if (req.files?.image?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.image[0].path, {
                folder: "skills"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }

        const newSkill = await Skill.create({ ...req.body, image: uploadedImage })
        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouvelle compétance ajoutée",
            newSkill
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

module.exports = addSkillService