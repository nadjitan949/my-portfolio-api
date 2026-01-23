const express = require("express")
const addLanguagesController = require("./create/create.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const allLanguagesController = require("./list/list.controller")
const updateLanguagesController = require("./update/update.controller")
const deleteLanguageController = require("./destroy/destroy.controller")
const detailsLanguageController = require("./details/details.controller")

const langageRoute = express.Router()

langageRoute.get("/all", allLanguagesController)
langageRoute.get("/details/:id", detailsLanguageController)
langageRoute.post("/add", upload.fields([{ name: "icone", maxCount: 1 }]), addLanguagesController)
langageRoute.put("/update/:id", upload.fields([{ name: "icone", maxCount: 1 }]), updateLanguagesController)
langageRoute.delete("/delete/:id", deleteLanguageController)

module.exports = langageRoute