const Review = require("../../databases/model/tables/reviews.model")
const responses = require("../../messages/responses")

async function addReviewService(req, res) {

    try {

        const newReview = await Review.create(req.body)
        return res.status(responses.CREATED).json({
            success: true,
            message: "Commanetaire ajouté",
            newReview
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

module.exports = addReviewService