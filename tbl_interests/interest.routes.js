const express = require("express")
const addInterestController = require("./create/create.controller")
const allInterestController = require("./list/list.controller")
const deleteInterestController = require("./destroy/destroy.controller")
const detailsInterestController = require("./details/details.controller")

const interestRoute = express.Router()

interestRoute.get("/all", allInterestController)
interestRoute.get("/details/:id", detailsInterestController)
interestRoute.post("/add", addInterestController)
interestRoute.delete("/delete/:id", deleteInterestController)

module.exports = interestRoute