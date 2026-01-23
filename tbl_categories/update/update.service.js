const Category = require("../../databases/model/tables/categories.model")
const responses = require("../../messages/responses")

async function updateCategoryService(req, res) {

    try {

        const id = req.params.id
        const category = await Category.findByPk(id)
        if(!category){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Category introuvable"
            })
        }

        await category.update(req.body)
        return res.status(responses.OK).json({
            success: true,
            message: "Category mis a jour",
            category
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

module.exports = updateCategoryService