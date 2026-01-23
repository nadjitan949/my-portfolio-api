const express = require("express")
const allStatsController = require("./list/list.controller")

const statRoute = express.Router()

statRoute.get("/all", allStatsController)

module.exports = statRoute