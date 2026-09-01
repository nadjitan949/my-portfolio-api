const express = require("express")
const addCollabController = require("./create/create.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const allCollabController = require("./list/list.controller")
const updateCollabController = require("./update/update.controller")
const deleteCollabController = require("./destroy/destroy.controller")
const detailsCollabController = require("./details/details.controller")
const authMiddleware = require("../middleware/auth/middleware")

const collabRoute = express.Router()

collabRoute.get("/all", allCollabController)
collabRoute.get("/details/:id", authMiddleware, detailsCollabController)

collabRoute.post("/add", upload.fields([{ name: "image", maxCount: 1 }]), authMiddleware, addCollabController)
collabRoute.put("/update/:id", upload.fields([{ name: "image", maxCount: 1 }]), authMiddleware, updateCollabController)
collabRoute.delete("/delete/:id", authMiddleware, deleteCollabController)

module.exports = collabRoute