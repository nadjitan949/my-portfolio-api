const express = require("express")
const addFeedbackController = require("./create/create.controller")
const allFeedbackController = require("./list/list.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const updateFeedbackController = require("./update/update.controller")
const deleteFeedbackController = require("./destroy/destroy.controller")
const detailsFeedbackController = require("./details/details.controller")
const authMiddleware = require("../middleware/auth/middleware")

const feedsRoute = express.Router()

feedsRoute.get("/all", allFeedbackController)
feedsRoute.get("/details/:id", authMiddleware, detailsFeedbackController)
feedsRoute.post("/add", upload.fields([{ name: "image", maxCount: 1 }]), addFeedbackController)
feedsRoute.put("/update/:id", upload.fields([{ name: "image", maxCount: 1 }]), authMiddleware, updateFeedbackController)
feedsRoute.delete("/delete/:id", authMiddleware, deleteFeedbackController)

module.exports = feedsRoute