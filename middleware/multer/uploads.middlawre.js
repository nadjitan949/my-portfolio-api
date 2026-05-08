const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = file.fieldname === "certifFile" ? "uploads/resumes/" : "uploads/temp/";
        
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
        const prefix = file.fieldname === "certifFile" ? "certif" : "logo";
        cb(null, `${prefix}-${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        if (file.fieldname === "certifFile") {
            if (file.mimetype === "application/pdf") {
                cb(null, true);
            } else {
                cb(new Error("Le certificat doit être un fichier PDF"), false);
            }
        } else if (file.fieldname === "logo") {
            if (file.mimetype.startsWith("image/")) {
                cb(null, true);
            } else {
                cb(new Error("Le logo doit être une image"), false);
            }
        } else {
            cb(new Error("Champ de fichier non reconnu"), false);
        }
    }
});

module.exports = upload;