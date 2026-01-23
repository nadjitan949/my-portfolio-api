const Project = require("../../databases/model/tables/projects.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function deleteProjectService(req, res) {

    try {

        const id = req.params.id
        const project = await Project.findByPk(id)
        if (!project) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Projet introuvable"
            })
        }

        let computerView = project.computerView
        let tabletteView = project.tabletteView
        let mobileView = project.mobileView

        if (computerView?.public_id) {
            await cloudinary.uploader.destroy(computerView.public_id)
        }
        if (tabletteView?.public_id) {
            await cloudinary.uploader.destroy(tabletteView.public_id)
        }
        if (mobileView?.public_id) {
            await cloudinary.uploader.destroy(mobileView.public_id)
        }

        await project.destroy()
        return res.status(responses.OK).json({
            success: true,
            message: "Projet supprimmé avec success"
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

module.exports = deleteProjectService