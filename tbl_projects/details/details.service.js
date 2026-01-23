const Project = require("../../databases/model/tables/projects.model")
const responses = require("../../messages/responses")

async function detailsProjectService(req, res) {

    try {

        const id = req.params.id
        const project = await Project.findByPk(id)
        if(!project){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Projet introuvable"
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Details du projets",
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

module.exports = detailsProjectService