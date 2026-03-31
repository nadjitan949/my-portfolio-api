const express = require("express")
const allVisitsController = require("./list/list.controller")
const authMiddleware = require("../middleware/auth/middleware")
const deleteVisitController = require("./destroy/destroy.controller")

const visitRoute = express.Router()

visitRoute.get("/all", authMiddleware, allVisitsController)
visitRoute.delete("/delete/:id", authMiddleware, deleteVisitController)

module.exports = visitRoute