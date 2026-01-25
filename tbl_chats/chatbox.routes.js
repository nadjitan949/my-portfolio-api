const express = require("express")
const trackChatController = require("./list/list.controller")
const detailChatController = require("./details/details.controller")
const deleteChatsController = require("./destroy/destroy.controller")
const authMiddleware = require("../middleware/auth/middleware")

const chatboxRoute = express.Router()

chatboxRoute.get("/all", authMiddleware, trackChatController)
chatboxRoute.get("/details/:sessionId", authMiddleware, detailChatController)
chatboxRoute.delete("/delete/:sessionId", authMiddleware, deleteChatsController)

module.exports = chatboxRoute