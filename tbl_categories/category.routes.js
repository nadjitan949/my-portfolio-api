const express = require("express")
const addCategoryController = require("./create/create.controller")
const allCategoriesController = require("./list/list.controller")
const updateCategoryController = require("./update/update.controller")
const deleteCategoryController = require("./destroy/destroy.controller")
const detailsCategoryController = require("./details/details.controller")

const categoryRoute = express.Router()

categoryRoute.get("/all", allCategoriesController)
categoryRoute.get("/details/:id", detailsCategoryController)

categoryRoute.post("/add", addCategoryController)
categoryRoute.put("/update/:id", updateCategoryController)
categoryRoute.delete("/delete/:id", deleteCategoryController)

module.exports = categoryRoute