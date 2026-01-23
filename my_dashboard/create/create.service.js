const Me = require("../../databases/model/tables/me.model")
const responses = require("../../messages/responses")
const bcrypt = require("bcrypt")

async function accountService(req, res) {

    try {

        const { password } = req.body

        const me = await Me.findAll()
        if(me.length === 1){
            return res.status(responses.FORBIDDEN).json({
                success: false,
                message: "Seulement un compte autorisé"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)
        const newMe = await Me.create({...req.body, password: hashPassword})
        return res.status(responses.CREATED).json({
            success: true,
            message: "Compte crée avec succes",
            newMe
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

module.exports = accountService