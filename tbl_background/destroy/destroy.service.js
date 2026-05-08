const Background = require("../../databases/model/tables/background.model")
const responses = require("../../messages/responses")

async function deleteBackgroundService(req, res) {

    try {

        const id = req.params.id
        const background = await Background.findByPk(id)

        if(!background) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Parcours introuvable"
            })
        }

        await background.destroy()

        return res.status(responses.OK).json({
            success: true,
            message: "Parcours supprimé avec succes !"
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

module.exports = deleteBackgroundService