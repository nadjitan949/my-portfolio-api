const User = require("../../databases/model/tables/users.model")
const responses = require("../../messages/responses")

async function loginUserService(req, res) {

    try {

        const { email } = req.body
        const isMacth = await User.findOne({ where: { email } })
        if(!isMacth){
            return res.status(responses.UNAUTHORIZED).json({
                success: false,
                message: "Identifiant incorrect"
            })
        }

        return res.status(responses.OK).json({
            success: true,
            message: "Bienvenus sur votre compte " + isMacth.firstname
        })
        
    } catch (error) {
        console.log("Erreur: ", error),
        res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur inter survenus",
            error
        })
    }
    
}

module.exports = loginUserService