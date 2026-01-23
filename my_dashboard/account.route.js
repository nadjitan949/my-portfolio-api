const express = require("express")
const accountController = require("./create/create.controller")
const myLoginController = require("./login/login.controller")

const accountRoute = express.Router()

accountRoute.post("/register", accountController)
accountRoute.post("/login", myLoginController)

module.exports = accountRoute