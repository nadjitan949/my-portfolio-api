const User = require("../../databases/model/tables/users.model")
const responses = require("../../messages/responses")
const jwt = require("jsonwebtoken")
require("dotenv").config()

async function loginUserService(req, res) {

    try {

        const { email } = req.body
        const isMacth = await User.findOne({ where: { email } })
        if(!isMacth){
            return res.status(responses.OK).json({
                success: false,
                message: "Identifiant incorrect"
            })
        }

        const token = jwt.sign(
            { id: isMacth.id, email: isMacth.email },
            process.env.TOKEN_SECRETE_KEY,
            { expiresIn: process.env.EXPIRE_IN }
        )

        return res.status(responses.OK).json({
            success: true,
            message: "Bienvenus sur votre compte " + isMacth.firstname,
            token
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