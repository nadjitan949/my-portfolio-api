const Project = require("../../databases/model/tables/projects.model")
const responses = require("../../messages/responses")

async function allProjectService(req, res) {

    try {

        const projects = await Project.findAll({
            order: [["createdAt", "DESC"]]
        })
        if(projects.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun projet realise pour le moments",
                projects
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des projets",
            projects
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

module.exports = allProjectService