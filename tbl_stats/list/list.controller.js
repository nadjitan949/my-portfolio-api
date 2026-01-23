const responses = require("../../messages/responses");
const allStatsSetvice = require("./list.service");

async function allStatsController(req, res) {

    try {

        await allStatsSetvice(req, res)

    } catch (error) {
        console.log("Erreur: ", error);
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        })
    }

}

module.exports = allStatsController