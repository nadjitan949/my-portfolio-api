const responses = require("../../messages/responses")
const addInterestService = require("./create.service")

async function addInterestController(req, res) {

    try {

        await addInterestService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = addInterestController