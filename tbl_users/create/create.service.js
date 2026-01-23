const User = require("../../databases/model/tables/users.model")
const responses = require("../../messages/responses")


async function addUserService(req, res) {

    try {

        const { email } = req.body
        const user = await User.findOne({ where: { email } })
        if (user) {
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Cet email est deja associer a un autre utilisateur."
            })
        }

        const newUser = await User.create(req.body)

        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouvelle utilisateur crée !",
            newUser
        })

    } catch (error) {
        console.log("Erreur: ", error)
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }

}

module.exports = addUserService