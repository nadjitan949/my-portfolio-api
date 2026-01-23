const responses = require("../../messages/responses")
const allCategoriesService = require("./list.service")

async function allCategoriesController(req, res) {

    try {

        await allCategoriesService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allCategoriesController