const Feedback = require("../../databases/model/tables/feedbacks.model")
const responses = require("../../messages/responses")

async function detailsFeedBackService(req, res) {

    try {

        const id = req.params.id
        const feedback = await Feedback.findByPk(id)
        if(!feedback){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Feedback introuvable"
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Details du feedback",
            feedback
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

module.exports = detailsFeedBackService