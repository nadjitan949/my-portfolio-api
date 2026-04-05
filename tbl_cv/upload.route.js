const express = require("express")
const exposeCvController = require("./expose/expose.controller")
const uploadCvController = require("./upload/upload.controller")
const localUpload = require("../middleware/multer/localUpload.middleware")
const downloadCvController = require("./download/download.controller")

const cvRoute = express.Router()

cvRoute.get("/expose", exposeCvController)
cvRoute.get("/download", downloadCvController)
cvRoute.post("/upload", cvRoute.post("/upload", localUpload.fields([{ name: 'cv', maxCount: 1 }]), uploadCvController), uploadCvController)

module.exports = cvRoute