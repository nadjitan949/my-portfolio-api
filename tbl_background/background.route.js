const express = require("express")
const upload = require("../middleware/multer/uploads.middlawre")
const createBackgroundController = require("./create/create.controller")
const allBackgroundController = require("./list/list.controller")
const updateBackgroundController = require("./update/update.controller")
const deleteBackgroundController = require("./destroy/destroy.controller")
const detailBackgroundController = require("./details/detail.controller")

const backgroundRoute = express.Router()

backgroundRoute.get('/all', allBackgroundController)
backgroundRoute.get('/details/:id', detailBackgroundController)
// Dans background.route.js
backgroundRoute.post("/add", upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "certifFile", maxCount: 1 }
]), createBackgroundController);

backgroundRoute.put("/update/:id", upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "certifFile", maxCount: 1 }
]), updateBackgroundController);
backgroundRoute.delete('/destroy/:id', deleteBackgroundController)

module.exports = backgroundRoute