const express = require("express")
const allVisitsController = require("./list/list.controller")
const authMiddleware = require("../middleware/auth/middleware")

const visitRoute = express.Router()

visitRoute.get("/all", authMiddleware, allVisitsController)

module.exports = visitRoute