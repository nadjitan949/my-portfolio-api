const Langage = require("../../databases/model/tables/langages")
const responses = require("../../messages/responses")

async function allLanguagesService(req, res) {

    try {

        const languages = await Langage.findAll({
            order: [["createdAt", "DESC"]]
        })
        if(languages.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun langages renseigé",
                languages
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des languages",
            languages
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

module.exports = allLanguagesService