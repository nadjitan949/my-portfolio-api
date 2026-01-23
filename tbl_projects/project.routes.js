const express = require("express")
const addProjectController = require("./create/create.controller")
const upload = require("../middleware/multer/uploads.middlawre")
const allProjectController = require("./list/list.controller")
const updateProjectController = require("./update/update.controller")
const deleteProjectController = require("./destroy/destroy.controller")
const detailsProjectController = require("./details/details.controller")

const projectRoute = express.Router()

projectRoute.get("/all", allProjectController)
projectRoute.get("/details/:id", detailsProjectController)

projectRoute.post(
    "/add",
    upload.fields([
        { name: "computerView", maxCount: 1 },
        { name: "tabletteView", maxCount: 1 },
        { name: "mobileView", maxCount: 1 }
    ]),
    addProjectController
)
projectRoute.put("/update/:id",
    upload.fields([
        { name: "computerView", maxCount: 1 },
        { name: "tabletteView", maxCount: 1 },
        { name: "mobileView", maxCount: 1 }
    ]),
    updateProjectController
)
projectRoute.delete("/delete/:id", deleteProjectController)

module.exports = projectRoute