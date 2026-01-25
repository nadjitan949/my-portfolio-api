const express = require("express")
const addCategoryController = require("./create/create.controller")
const allCategoriesController = require("./list/list.controller")
const updateCategoryController = require("./update/update.controller")
const deleteCategoryController = require("./destroy/destroy.controller")
const detailsCategoryController = require("./details/details.controller")
const authMiddleware = require("../middleware/auth/middleware")

const categoryRoute = express.Router()

categoryRoute.get("/all", allCategoriesController)
categoryRoute.get("/details/:id", authMiddleware, detailsCategoryController)

categoryRoute.post("/add", authMiddleware, addCategoryController)
categoryRoute.put("/update/:id", authMiddleware, updateCategoryController)
categoryRoute.delete("/delete/:id", authMiddleware, deleteCategoryController)

module.exports = categoryRoute