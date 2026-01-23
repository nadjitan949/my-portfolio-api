const Collab = require("../../databases/model/tables/collabs.model");
const responses = require("../../messages/responses");

async function allCollabService(req, res) {

    try {

        const collabs = await Collab.findAll({
            order: [["createdAt", "DESC"]]
        })
        if (collabs.length === 0) {
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun collaborateur enregistrer pour le moment",
                collabs
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des collaborateurs",
            collabs
        })

    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }

}

module.exports = allCollabService