const Collab = require("../../databases/model/tables/collabs.model")
const responses = require("../../messages/responses")

async function addCollabService(req, res) {

    try {

        const { link } = req.body
        const collab = await Collab.findOne({ where: { link } })
        if(collab){
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Cet url appartient dej a un autre utilisateur"
            })
        }

        const newCollab = await Collab.create(req.body)

        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouveau collaborateur ajoute",
            newCollab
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

module.exports = addCollabService