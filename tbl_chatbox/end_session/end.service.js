const responses = require("../../messages/responses")
const { sessions } = require("../../bot/askGroq") // 🔹 Assure-toi d’exporter `sessions` depuis ton askGroq

async function endSessionService(req, res) {
    try {
        const { sessionId } = req.body

        if (sessionId && sessions[sessionId]) {
            delete sessions[sessionId]
            return res.json({ success: true })
        }

        // Si la session n'existe pas
        return res.status(responses.NOT_FOUND).json({
            success: false,
            message: "Session introuvable"
        })

    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }
}

module.exports = endSessionService
