const Review = require("../../databases/model/tables/reviews.model")
const responses = require("../../messages/responses")

async function allReviewsService(req, res) {

    try {

        const reviews = await Review.findAll({
            order: [["createdAt", "DESC"]]
        })
        if(reviews.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun commentaire pour l'instant",
                reviews
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des commentaires",
            reviews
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

module.exports = allReviewsService