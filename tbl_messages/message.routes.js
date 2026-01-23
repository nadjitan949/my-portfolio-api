const express = require("express")
const sendMessageController = require("./create/create.controller")
const allMessageController = require("./list/list.controller")
const deleteMessageController = require("./destroy/destroy.controller")
const detailMessageController = require("./details/details.controller")

const messageRoute = express.Router()

messageRoute.get("/all", allMessageController)
messageRoute.get("/details/:id", detailMessageController)
messageRoute.post("/send", sendMessageController)
messageRoute.delete("/delete/:id", deleteMessageController)

module.exports = messageRoute