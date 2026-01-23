const express = require("express")
const chatController = require("./messages/chat.controller")
const endSessionController = require("./end_session/end.controller")

const chatRoute = express.Router()

chatRoute.post("/messages", chatController)
chatRoute.post("/end-session", endSessionController)

module.exports = chatRoute