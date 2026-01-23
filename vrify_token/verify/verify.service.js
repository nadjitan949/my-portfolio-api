const responses = require("../../messages/responses")
const jwt = require("jsonwebtoken")

async function verifyTokenService(req, res) {
    try {
        const authHeader = req.headers.authorization
        const token = authHeader && authHeader.split(' ')[1]

        if (!token) {
            return res.status(responses.UNAUTHORIZED).json({
                success: false,
                message: "Accès refusé, token manquant"
            });
        }

        const decode = jwt.verify(token, process.env.TOKEN_SECRETE_KEY);
        req.user = decode
        return res.status(responses.OK).json({
            success: true,
            message: "Token valide",
            user: { id: decode.id, email: decode.email }
        });

    } catch (error) {
        console.log("Erreur verification token: ", error.message);
        return res.status(responses.UNAUTHORIZED).json({
            success: false,
            message: "Session expirée ou token invalide",
            error: error.message
        })
    }
}

module.exports = verifyTokenService;