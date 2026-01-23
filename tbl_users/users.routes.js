const express = require("express")
const addUserController = require("./create/create.controller")
const allUsersController = require("./list/list.controller")
const updateUserController = require("./update/update.controller")
const deleteUserController = require("./destroy/destroy.controller")

const userRoute = express.Router()

userRoute.get("/all", allUsersController)
userRoute.post("/add", addUserController)
userRoute.put("/update/:id", updateUserController)
userRoute.delete("/delete/:id", deleteUserController)

module.exports = userRoute