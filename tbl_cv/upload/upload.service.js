const fs = require("fs");
const path = require("path");
const Cv = require("../../databases/model/tables/cv.model");
const responses = require("../../messages/responses");

async function uploadCvService(req, res) {
    try {
        const existingCv = await Cv.findAll();

        // 1. Si un CV existe, on supprime le fichier LOCAL et l'entrée DB
        if (existingCv.length > 1) {
            await Cv.destroy({ where: {}, truncate: false });
        }

        // 2. Vérifier si Multer a bien enregistré le fichier
        // Note : Avec diskStorage, Multer remplit req.files.cv[0] (si tu utilises .fields)
        const fileData = req.files?.cv?.[0];

        if (!fileData) {
            return res.status(responses.BAD_REQUEST).json({
                success: false,
                message: "Veuillez fournir un fichier PDF"
            });
        }

        // 3. Préparer les données pour la DB
        // On stocke le chemin relatif pour pouvoir y accéder via Express static
        const uploadedFile = {
            url: `/uploads/resumes/${fileData.filename}`, 
            path: fileData.path, // Utile pour la suppression plus tard
            filename: fileData.filename
        };

        const newCv = await Cv.create({
            ...req.body,
            url: uploadedFile.url,
            path: uploadedFile.path,
            filename: uploadedFile.filename
        });

        return res.status(responses.CREATED).json({
            success: true,
            message: "CV local enregistré avec succès",
            newCv
        });

    } catch (error) {
        console.log("Erreur: ", error);
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        });
    }
}

module.exports = uploadCvService;