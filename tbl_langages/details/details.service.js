const Langage = require("../../databases/model/tables/langages")
const responses = require("../../messages/responses")

async function detailsLanguageService(req, res) {

    try {

        const id = req.params.id
        const language = await Langage.findByPk(id)
        if(!language){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Language introuvable"
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Details du language",
            language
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

module.exports = detailsLanguageService