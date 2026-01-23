import jwt from "jsonwebtoken"
import responses from "../../messages/responses.js"
import User from "../../databases/model/tables/users.model.js"

const authMiddleware = async (req, res, next) => {
  try {

    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(responses.UNAUTHORIZED).json({
        success: false,
        message: "Accès refusé. Token manquant."
      })
    }

    const token = authHeader.split(" ")[1]

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findByPk(decoded.id)

    if (!user) {
      return res.status(responses.UNAUTHORIZED).json({
        success: false,
        message: "Utilisateur non valide."
      })
    }
    req.user = user

    next()

  } catch (error) {
    return res.status(responses.UNAUTHORIZED).json({
      success: false,
      message: "Token invalide ou expiré."
    })
  }
}

export default authMiddleware
