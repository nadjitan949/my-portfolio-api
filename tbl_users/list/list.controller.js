const responses = require("../../messages/responses");
const allUsersService = require("./list.service");

async function allUsersController(req, res) {

    try {

        await allUsersService(req, res)
        
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }
    
}

module.exports = allUsersController