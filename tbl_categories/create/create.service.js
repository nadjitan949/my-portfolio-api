const Category = require("../../databases/model/tables/categories.model")
const responses = require("../../messages/responses")

async function addCategoryService(req, res) {

    try {

        const { name } = req.body
        const category = await Category.findOne({where: {name}})
        if(category){
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Une categorie identique existe deja"
            })
        }

        const newCategory = await Category.create(req.body)
        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouvelle categorie ajouté",
            newCategory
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

module.exports = addCategoryService