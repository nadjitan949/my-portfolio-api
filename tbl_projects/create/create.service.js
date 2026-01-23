const Project = require("../../databases/model/tables/projects.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function addProjectService(req, res) {

    try {

        const {
            title,
            description,
            type,
            status,
            live,
            github
        } = req.body

        const collabTags = req.body.collabTags ? JSON.parse(req.body.collabTags) : []
        const tools = req.body.tools ? JSON.parse(req.body.tools) : []

        let computerView = null
        let tabletteView = null
        let mobileView = null

        if (req.files?.computerView?.[0]) {
            const result = await cloudinary.uploader.upload(
                req.files.computerView[0].path,
                { folder: "projects/desktop" }
            )
            computerView = {
                url: result.secure_url,
                public_id: result.public_id
            }
        }

        if (req.files?.tabletteView?.[0]) {
            const result = await cloudinary.uploader.upload(
                req.files.tabletteView[0].path,
                { folder: "projects/tablet" }
            )
            tabletteView = {
                url: result.secure_url,
                public_id: result.public_id
            }
        }

        if (req.files?.mobileView?.[0]) {
            const result = await cloudinary.uploader.upload(
                req.files.mobileView[0].path,
                { folder: "projects/mobile" }
            )
            mobileView = {
                url: result.secure_url,
                public_id: result.public_id
            }
        }

        const data = {
            title,
            description,
            type,
            status,
            live,
            github,
            collabTags,
            tools,
            computerView,
            tabletteView,
            mobileView
        }

        const project = await Project.create(data)
        return res.status(responses.OK).json({
            success: true,
            message: "Noveau projet ajoutée",
            project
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

module.exports = addProjectService