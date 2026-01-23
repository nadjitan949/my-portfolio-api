const Review = require("../../databases/model/tables/reviews.model")
const responses = require("../../messages/responses")

async function updateReviewService(req, res) {

    try {

        const id = req.params.id
        const review = await Review.findByPk(id)
        if(!review){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Commentaire introuvable"
            })
        }

        await review.update(req.body)
        return res.status(responses.OK).json({
            success: true,
            message: "Commentaire mis a jour",
            review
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

module.exports = updateReviewService