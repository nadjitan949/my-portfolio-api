const Background = require("../../databases/model/tables/background.model")
const responses = require("../../messages/responses")

async function allBackgroundService(req, res) {

    try {

        const backgrounds = await Background.findAll()
        if (backgrounds.length === 0) {
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun parcour enregistré pour le moment",
                backgrounds
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "List des parcours",
            backgrounds
        })

    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }

}

module.exports = allBackgroundService