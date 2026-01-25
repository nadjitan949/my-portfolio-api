const responses = require("../../messages/responses")
const addUserService = require("./create.service")


async function addUserController(rea, res) {

    try {

        await addUserService(rea, res)

    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }

}

module.exports = addUserController