const responses = require("../../messages/responses");
const verifyTokenService = require("./verify.service");

async function verifyTokenController(req, res) {

    try {

        await verifyTokenService(req, res)
        
    } catch (error) {
        console.log("Erreur verification token: ", error.message);
        return res.status(responses.UNAUTHORIZED).json({
            success: false,
            message: "Session expirée ou token invalide",
            error: error.message
        })
    }
    
}

module.exports = verifyTokenController