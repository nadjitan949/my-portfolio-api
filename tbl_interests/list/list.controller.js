const responses = require("../../messages/responses")
const allInterestService = require("./list.service")

async function allInterestController(req, res) {

    try {

        await allInterestService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allInterestController