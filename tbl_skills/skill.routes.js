const express = require("express")
const addSkillController = require("./create/create.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const allSkillsController = require("./list/list.controller")
const updateSkillController = require("./update/update.controller")
const deleteSkillController = require("./destroy/destroy.controller")
const detailsSkillController = require("./details/detail.controller")

const skillRoute = express.Router()

skillRoute.get("/all", allSkillsController)
skillRoute.get("/details/:id", detailsSkillController)
skillRoute.post("/add", upload.fields([{ name: "image", maxCount: 1 }]), addSkillController)
skillRoute.put("/update/:id", upload.fields([{ name: "image", maxCount: 1 }]), updateSkillController)
skillRoute.delete("/delete/:id", deleteSkillController)

module.exports = skillRoute