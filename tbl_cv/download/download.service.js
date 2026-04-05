const path = require("path");
const fs = require("fs");
const Cv = require("../../databases/model/tables/cv.model");
const responses = require("../../messages/responses");

async function downloadCvService(req, res) {
    try {
        const lastCv = await Cv.findOne({ order: [['id', 'DESC']] });

        if (!lastCv || !lastCv.path) {
            return res.status(responses.NOT_FOUND).json({ message: "Fichier introuvable" });
        }

        const filePath = path.resolve(lastCv.path);

        if (fs.existsSync(filePath)) {
            // Force le téléchargement avec un nom de fichier propre
            return res.download(filePath, "CV_Nadjitan_Betan.pdf");
        } else {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Le fichier n'existe plus sur le disque"
            });
        }
    } catch (error) {
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur serveur",
            error: error.message
        });
    }
}

module.exports = downloadCvService;