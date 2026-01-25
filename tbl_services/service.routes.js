const express = require("express")
const addServiceController = require("./create/create.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const allServicesController = require("./list/list.controller")
const updateServiceController = require("./update/update.controller")
const deleteServiceController = require("./destroy/destroy.controller")
const detailsServiceController = require("./details/details.controller")
const trackVisit = require("../middleware/tackVisit/visits")
const authMiddleware = require("../middleware/auth/middleware")

const servicesRoute = express.Router()

servicesRoute.get("/all", trackVisit, allServicesController)
servicesRoute.get("/details/:id", trackVisit, authMiddleware, detailsServiceController)

servicesRoute.post("/add", upload.fields([{ name: "image", maxCount: 1 }]), addServiceController)
servicesRoute.put("/update/:id", upload.fields([{ name: "image", maxCount: 1 }]), authMiddleware, updateServiceController)
servicesRoute.delete("/delete/:id", authMiddleware, deleteServiceController)

module.exports = servicesRoute