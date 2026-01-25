const express = require("express")
const addUserController = require("./create/create.controller")
const allUsersController = require("./list/list.controller")
const updateUserController = require("./update/update.controller")
const deleteUserController = require("./destroy/destroy.controller")
const authMiddleware = require("../middleware/auth/middleware")

const userRoute = express.Router()

userRoute.get("/all", authMiddleware, allUsersController)
userRoute.post("/add", addUserController)
userRoute.put("/update/:id", authMiddleware, updateUserController)
userRoute.delete("/delete/:id", authMiddleware, deleteUserController)

module.exports = userRoute