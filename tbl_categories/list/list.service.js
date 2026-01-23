const Category = require("../../databases/model/tables/categories.model")
const Skill = require("../../databases/model/tables/skills.model")
const responses = require("../../messages/responses")

async function allCategoriesService(req, res) {

    try {

        const categories = await Category.findAll({include: { model: Skill }})
        if(categories.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Acune categori enregistrer pour l'instant",
                categories
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des categories",
            categories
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

module.exports = allCategoriesService