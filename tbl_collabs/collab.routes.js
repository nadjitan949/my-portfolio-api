const express = require("express")
const addCollabController = require("./create/create.controller")
const allCollabController = require("./list/list.controller")
const updateCollabController = require("./update/update.controller")
const deleteCollabController = require("./destroy/destroy.controller")
const detailsCollabController = require("./details/details.controller")
const authMiddleware = require("../middleware/auth/middleware")

const collabRoute = express.Router()

collabRoute.get("/all", authMiddleware, allCollabController)
collabRoute.get("/details/:id", authMiddleware, detailsCollabController)

collabRoute.post("/add", authMiddleware, addCollabController)
collabRoute.put("/update/:id", authMiddleware, updateCollabController)
collabRoute.delete("/delete/:id", authMiddleware, deleteCollabController)

module.exports = collabRoute