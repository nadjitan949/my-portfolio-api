const Category = require("../../databases/model/tables/categories.model")
const responses = require("../../messages/responses")

async function deleteCategoryService(req, res) {

    try {

        const id = req.params.id
        const category = await Category.findByPk(id)
        if(!category){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Categorie introuvable"
            })
        }

        await category.destroy()
        return res.status(responses.OK).json({
            success: true,
            message: "Categorie supprimée"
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

module.exports = deleteCategoryService