const express = require("express")
const loginUserController = require("./login/login.controller")

const loginRoute = express.Router()

loginRoute.post("/", loginUserController)

module.exports = loginRoute