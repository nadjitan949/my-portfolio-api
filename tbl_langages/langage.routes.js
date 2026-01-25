const express = require("express")
const addLanguagesController = require("./create/create.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const allLanguagesController = require("./list/list.controller")
const updateLanguagesController = require("./update/update.controller")
const deleteLanguageController = require("./destroy/destroy.controller")
const detailsLanguageController = require("./details/details.controller")
const authMiddleware = require("../middleware/auth/middleware")

const langageRoute = express.Router()

langageRoute.get("/all", allLanguagesController)
langageRoute.get("/details/:id", authMiddleware, detailsLanguageController)
langageRoute.post("/add", upload.fields([{ name: "icone", maxCount: 1 }]), authMiddleware, addLanguagesController)
langageRoute.put("/update/:id", upload.fields([{ name: "icone", maxCount: 1 }]), authMiddleware, updateLanguagesController)
langageRoute.delete("/delete/:id", authMiddleware, deleteLanguageController)

module.exports = langageRoute