const express = require("express")
const addReviewController = require("./create/create.controller")
const allReviewsController = require("./list/list.controller")
const updateReviewController = require("./update/update.controller")
const deleteReviewController = require("./delete/delete.controller")
const detailsReviewService = require("./details/details.service")
const trackVisit = require("../middleware/tackVisit/visits")
const authMiddleware = require("../middleware/auth/middleware")

const reveiwRoute = express.Router()

reveiwRoute.get("/all", trackVisit, allReviewsController)
reveiwRoute.get("/details/:id", detailsReviewService)
reveiwRoute.post("/add", addReviewController)
reveiwRoute.put("/update/:id", authMiddleware, updateReviewController)
reveiwRoute.delete("/delete/:id", authMiddleware, deleteReviewController)
module.exports = reveiwRoute