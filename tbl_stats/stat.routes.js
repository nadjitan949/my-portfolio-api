const express = require("express")
const allStatsController = require("./list/list.controller")
const authMiddleware = require("../middleware/auth/middleware")

const statRoute = express.Router()

statRoute.get("/all", authMiddleware, allStatsController)

module.exports = statRoute