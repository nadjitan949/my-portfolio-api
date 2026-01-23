const Project = require("../../databases/model/tables/projects.model")
const cloudinary = require("../../config/cloudinary")
const responses = require("../../messages/responses")

async function updateProjectService(req, res) {
  try {
    const { id } = req.params

    const {
      title,
      desciption,
      type,
      status,
      live,
      github
    } = req.body

    const project = await Project.findByPk(id)
    if (!project) {
      return res.status(responses.NOT_FOUND).json({
        success: false,
        message: "Projet introuvable"
      })
    }

    const collabTags = req.body.collabTags ? JSON.parse(req.body.collabTags) : project.collabTags
    const tools = req.body.tools ? JSON.parse(req.body.tools) : project.tools

    let computerView = project.computerView
    let tabletteView = project.tabletteView
    let mobileView = project.mobileView

    // ===== Desktop =====
    if (req.files?.computerView?.[0]) {
      if (computerView?.public_id) {
        await cloudinary.uploader.destroy(computerView.public_id)
      }

      const result = await cloudinary.uploader.upload(
        req.files.computerView[0].path,
        { folder: "projects/desktop" }
      )

      computerView = {
        url: result.secure_url,
        public_id: result.public_id
      }
    }

    // ===== Tablet =====
    if (req.files?.tabletteView?.[0]) {
      if (tabletteView?.public_id) {
        await cloudinary.uploader.destroy(tabletteView.public_id)
      }

      const result = await cloudinary.uploader.upload(
        req.files.tabletteView[0].path,
        { folder: "projects/tablet" }
      )

      tabletteView = {
        url: result.secure_url,
        public_id: result.public_id
      }
    }

    // ===== Mobile =====
    if (req.files?.mobileView?.[0]) {
      if (mobileView?.public_id) {
        await cloudinary.uploader.destroy(mobileView.public_id)
      }

      const result = await cloudinary.uploader.upload(
        req.files.mobileView[0].path,
        { folder: "projects/mobile" }
      )

      mobileView = {
        url: result.secure_url,
        public_id: result.public_id
      }
    }

    await project.update({
      title,
      desciption,
      type,
      status,
      live,
      github,
      collabTags,
      tools,
      computerView,
      tabletteView,
      mobileView
    })

    return res.status(responses.OK).json({
      success: true,
      message: "Projet mis à jour avec succès",
      project
    })

  } catch (error) {
    console.error("Erreur update project :", error)
    return res.status(responses.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Erreur interne survenue",
      error
    })
  }
}

module.exports = updateProjectService
