const responses = require("../../messages/responses")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const Me = require("../../databases/model/tables/me.model")
require("dotenv").config()

const MAX_ATTEMPTS = 5
const BLOCK_TIME = 5 * 60 * 1000 

async function myLoginService(req, res) {
    try {
        const { email, password } = req.body

        const myAccount = await Me.findOne({ where: { email } })

        if (!myAccount) {
            return res.status(responses.OK).json({
                success: false,
                message: "Compte inconnu"
            })
        }

        if (myAccount.blockUntil && myAccount.blockUntil > new Date()) {
            const remaining = Math.ceil(
                (myAccount.blockUntil - new Date()) / 1000
            )

            return res.status(responses.UNAUTHORIZED).json({
                success: false,
                message: `Compte bloqué. Réessayez dans ${remaining}s`
            })
        }

        // 🔐 Vérification du mot de passe
        const isMatch = await bcrypt.compare(password, myAccount.password)

        if (!isMatch) {
            const attempts = myAccount.loginAttempts + 1

            // 🚫 Trop de tentatives → blocage
            if (attempts >= MAX_ATTEMPTS) {
                await myAccount.update({
                    loginAttempts: attempts,
                    blockUntil: new Date(Date.now() + BLOCK_TIME)
                })

                return res.status(responses.UNAUTHORIZED).json({
                    success: false,
                    message: "Trop de tentatives. Compte bloqué 5 minutes."
                })
            }

            // ❌ Mauvais mot de passe (mais pas encore bloqué)
            await myAccount.update({
                loginAttempts: attempts
            })

            return res.status(responses.OK).json({
                success: false,
                message: `Email ou mot de passe incorrect (${attempts}/${MAX_ATTEMPTS})`
            })
        }

        // ✅ Connexion réussie → reset sécurité
        await myAccount.update({
            loginAttempts: 0,
            blockUntil: null
        })

        const token = jwt.sign(
            { id: myAccount.id, email: myAccount.email },
            process.env.TOKEN_SECRETE_KEY,
            { expiresIn: process.env.EXPIRE_IN }
        )

        return res.status(responses.OK).json({
            success: true,
            message: "Bienvenue sur votre compte",
            token
        })

    } catch (error) {
        console.log("Erreur:", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue"
        })
    }
}

module.exports = myLoginService
