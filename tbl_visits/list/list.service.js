const Visit = require("../../databases/model/tables/visits.model");
const responses = require("../../messages/responses");

async function allVisitsService(req, res) {

    try {

        const visitsList = await Visit.findAll({
            order: [["createdAt", "DESC"]]
        })

        if(visitsList.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucune visite pour l'instant",
                visitsList
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Listes des visites",
            visitsList
        })
        
    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }

}

module.exports = allVisitsService