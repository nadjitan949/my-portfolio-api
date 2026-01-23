const responses = require("../../messages/responses")
const deleteCategoryService = require("./destroy.service")

async function deleteCategoryController(req, res) {

    try {

        await deleteCategoryService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = deleteCategoryController