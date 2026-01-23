const User = require("../../databases/model/tables/users.model");
const responses = require("../../messages/responses");

async function allUsersService(req, res) {

    try {

        const users = await User.findAll()
        if (users.length === 0){
            return res.status(responses.OK).json({
                success: true,
                message: "Aucun utilisateur enregistré",
                users
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Liste des utilisateurs trouvés",
            users
        })

    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }

}

module.exports = allUsersService