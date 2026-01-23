const express = require("express")
const addCollabController = require("./create/create.controller")
const allCollabController = require("./list/list.controller")
const updateCollabController = require("./update/update.controller")
const deleteCollabController = require("./destroy/destroy.controller")
const detailsCollabController = require("./details/details.controller")

const collabRoute = express.Router()

collabRoute.get("/all", allCollabController)
collabRoute.get("/details/:id", detailsCollabController)

collabRoute.post("/add", addCollabController)
collabRoute.put("/update/:id", updateCollabController)
collabRoute.delete("/delete/:id", deleteCollabController)

module.exports = collabRoute