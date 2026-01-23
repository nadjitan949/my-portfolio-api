const express = require("express")
const verifyTokenController = require("./verify/verify.controller")

const verifyRoute = express.Router()

verifyRoute.post("/token", verifyTokenController)

module.exports = verifyRoute