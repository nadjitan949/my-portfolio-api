const User = require("../../databases/model/tables/users.model")
const responses = require("../../messages/responses")

async function deleteUserService(req, res) {

    try {

        const id = req.params.id
        const user = await User.findByPk(id)
        if(!user){
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Utilisateur introuvable"
            })
        }

        await user.destroy()

        return res.status(responses.OK).json({
            success: true,
            message: "Utilisateur supprime avec succes",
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

module.exports = deleteUserService