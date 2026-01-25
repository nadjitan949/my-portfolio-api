const express = require("express")
const addSkillController = require("./create/create.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const allSkillsController = require("./list/list.controller")
const updateSkillController = require("./update/update.controller")
const deleteSkillController = require("./destroy/destroy.controller")
const detailsSkillController = require("./details/detail.controller")
const authMiddleware = require("../middleware/auth/middleware")

const skillRoute = express.Router()

skillRoute.get("/all", allSkillsController)
skillRoute.get("/details/:id", authMiddleware, detailsSkillController)
skillRoute.post("/add", upload.fields([{ name: "image", maxCount: 1 }]), addSkillController)
skillRoute.put("/update/:id", upload.fields([{ name: "image", maxCount: 1 }]), authMiddleware, updateSkillController)
skillRoute.delete("/delete/:id", authMiddleware, deleteSkillController)

module.exports = skillRoute