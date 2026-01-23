const express = require("express")
const trackChatController = require("./list/list.controller")
const detailChatController = require("./details/details.controller")
const deleteChatsController = require("./destroy/destroy.controller")

const chatboxRoute = express.Router()

chatboxRoute.get("/all", trackChatController)
chatboxRoute.get("/details/:sessionId", detailChatController)
chatboxRoute.delete("/delete/:sessionId", deleteChatsController)

module.exports = chatboxRoute