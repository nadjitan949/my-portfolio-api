const responses = require("../../messages/responses")
const myLoginService = require("./login.service")

async function myLoginController(req, res) {

    try {

        await myLoginService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = myLoginController