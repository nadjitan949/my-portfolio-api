const responses = require("../../messages/responses")
const addCategoryService = require("./create.service")

async function addCategoryController(req, res) {

    try {

        await addCategoryService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addCategoryController