const responses = require("../../messages/responses")
const addSkillService = require("./create.service")

async function addSkillController(req, res) {

    try {

        await addSkillService(req, res)

    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }

}

module.exports = addSkillController