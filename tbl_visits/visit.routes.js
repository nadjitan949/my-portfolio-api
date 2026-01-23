const express = require("express")
const allVisitsController = require("./list/list.controller")

const visitRoute = express.Router()

visitRoute.get("/all", allVisitsController)

module.exports = visitRoute