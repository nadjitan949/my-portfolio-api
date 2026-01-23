const responses = require("../../messages/responses");
const loginUserService = require("./login.service");

async function loginUserController(req, res) {
    try {

        await loginUserService(req, res)

    } catch (error) {
        console.log("Erreur: ", error);
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        });
    }
}

module.exports = loginUserController