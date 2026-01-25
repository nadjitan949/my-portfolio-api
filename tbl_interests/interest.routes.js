const express = require("express")
const addInterestController = require("./create/create.controller")
const allInterestController = require("./list/list.controller")
const deleteInterestController = require("./destroy/destroy.controller")
const detailsInterestController = require("./details/details.controller")
const authMiddleware = require("../middleware/auth/middleware")

const interestRoute = express.Router()

interestRoute.get("/all", authMiddleware, allInterestController)
interestRoute.get("/details/:id", authMiddleware, detailsInterestController)
interestRoute.post("/add", addInterestController)
interestRoute.delete("/delete/:id", authMiddleware, deleteInterestController)

module.exports = interestRoute