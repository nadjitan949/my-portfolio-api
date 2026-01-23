const responses = require("../../messages/responses")
const accountService = require("./create.service")

async function accountController(req, res) {

    try {

        await accountService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = accountController