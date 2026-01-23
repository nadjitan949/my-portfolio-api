const jwt = require("jsonwebtoken")
const responses = require("../../messages/responses")
require("dotenv").config()

function authMiddleware(req, res, next) {
    try {
        // 1️⃣ Récupérer le token depuis le header
        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(responses.UNAUTHORIZED).json({
                success: false,
                message: "Accès refusé. Token manquant."
            })
        }
        const token = authHeader.split(" ")[1]

        if (!token) {
            return res.status(responses.UNAUTHORIZED).json({
                success: false,
                message: "Token invalide."
            })
        }

        // 2️⃣ Vérifier le token
        const decoded = jwt.verify(token, process.env.TOKEN_SECRETE_KEY)
        req.user = decoded

        next()

    } catch (error) {
        return res.status(responses.UNAUTHORIZED).json({
            success: false,
            message: "Token expiré ou invalide.",
            error: error.message
        })
    }
}

module.exports = authMiddleware
