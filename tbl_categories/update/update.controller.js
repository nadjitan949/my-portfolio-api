const responses = require("../../messages/responses")
const updateCategoryService = require("./update.service")

async function updateCategoryController(req, res) {

    try {

        await updateCategoryService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = updateCategoryController