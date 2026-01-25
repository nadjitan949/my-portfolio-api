const express = require("express")
const sendMessageController = require("./create/create.controller")
const allMessageController = require("./list/list.controller")
const deleteMessageController = require("./destroy/destroy.controller")
const detailMessageController = require("./details/details.controller")
const authMiddleware = require("../middleware/auth/middleware")

const messageRoute = express.Router()

messageRoute.get("/all", authMiddleware, allMessageController)
messageRoute.get("/details/:id", authMiddleware, detailMessageController)
messageRoute.post("/send", sendMessageController)
messageRoute.delete("/delete/:id", authMiddleware, deleteMessageController)

module.exports = messageRoute