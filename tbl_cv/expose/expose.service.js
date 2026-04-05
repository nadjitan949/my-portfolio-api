const Cv = require("../../databases/model/tables/cv.model")
const responses = require("../../messages/responses")

async function exposeCvService(req, res) {

    try {

        const lastCv = await Cv.findOne({
            order: [['id', 'DESC']],
        });

        if (!lastCv) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Cv introuvable",
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Cv",
            lastCv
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

module.exports = exposeCvService