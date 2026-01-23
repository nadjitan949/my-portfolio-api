const Collab = require("../../databases/model/tables/collabs.model")
const Interest = require("../../databases/model/tables/interest.model")
const Message = require("../../databases/model/tables/messages.model")
const Review = require("../../databases/model/tables/reviews.model")
const Visit = require("../../databases/model/tables/visits.model")
const responses = require("../../messages/responses")

async function allStatsSetvice(req, res) {

    try {
        // Récupération de toutes les données en parallèle (plus rapide)
        const [Ocollabs, Omessages, Oreview, Ointerest, Ovisits] = await Promise.all([
            Collab.findAll(),
            Message.findAll(),
            Review.findAll(),
            Interest.findAll(),
            Visit.findAll()
        ])

        let totalRating = 0
        let averageRating = 0

        if (Oreview.length > 0) {
            for (let r of Oreview) {
                totalRating += r.rating
            }
            averageRating = (totalRating / Oreview.length).toFixed(1)
        }

        // Préparation de l'objet de réponse
        const stats = {
            collabs: Ocollabs.length,
            messages: Omessages.length,
            reviews: averageRating,
            interests: Ointerest.length,
            visits: Ovisits.length
        }

        // Envoi de la réponse au frontend
        res.status(responses.OK).json({
            success: true,
            stats
        });

    } catch (error) {
        console.log("Erreur: ", error);
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }

}

module.exports = allStatsSetvice