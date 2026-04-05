const multer = require("multer");
const path = require("path");
const fs = require("fs");

// On définit où stocker les fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/resumes/";
    // Crée le dossier s'il n'existe pas
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    // On génère un nom propre : cv-timestamp.pdf
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, `cv-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const localUpload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Seuls les PDF sont autorisés pour le CV"), false);
    }
  }
});

module.exports = localUpload;