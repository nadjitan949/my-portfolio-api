const Feedback = require("../../databases/model/tables/feedbacks.model")
const responses = require("../../messages/responses")

async function allFeedbackService(req, res) {

    try {

        const feedbacks = await Feedback.findAll({
            order: [["createdAt", "DESC"]]
        })
        if(feedbacks.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun temoignage de collaborateur",
                feedbacks
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des temoignage",
            feedbacks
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

module.exports = allFeedbackService