const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const projectFields = ["computerView", "tabletteView", "mobileView"];

        let dir = "uploads/temp/";
        if (file.fieldname === "certifFile") dir = "uploads/resumes/";
        if (projectFields.includes(file.fieldname)) dir = "uploads/projects/";

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);

        let prefix = "logo";
        if (file.fieldname === "certifFile") prefix = "certif";
        if (file.fieldname === "computerView") prefix = "computer";
        if (file.fieldname === "tabletteView") prefix = "tablet";
        if (file.fieldname === "mobileView") prefix = "mobile";
        if (file.fieldname === "image") prefix = "images"
        if (file.fieldname === "icone") prefix = "laguages-icone"

        cb(null, `${prefix}-${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const projectFields = ["computerView", "tabletteView", "mobileView", "icone", "image"];

        if (file.fieldname === "certifFile") {
            if (file.mimetype === "application/pdf") {
                cb(null, true);
            } else {
                cb(new Error("Le certificat doit être un fichier PDF"), false);
            }
        } else if (file.fieldname === "logo" || projectFields.includes(file.fieldname)) {
            if (file.mimetype.startsWith("image/")) {
                cb(null, true);
            } else {
                cb(new Error("Ce champ doit être une image"), false);
            }
        } else {
            cb(new Error("Champ de fichier non reconnu"), false);
        }
    }
});

module.exports = upload;