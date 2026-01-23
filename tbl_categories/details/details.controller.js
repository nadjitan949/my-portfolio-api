const responses = require("../../messages/responses")
const detailsCategoryService = require("./details.service")

async function detailsCategoryController(req, res) {

    try {

        await detailsCategoryService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = detailsCategoryController