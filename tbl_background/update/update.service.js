const Background = require("../../databases/model/tables/background.model")
const responses = require("../../messages/responses")
const cloudinary = require("../../config/cloudinary")
const fs = require("fs");
const path = require("path");

async function updateBackgroundService(req, res) {
    try {
        const { id } = req.params; // On récupère l'ID depuis l'URL
        
        // 1. Vérifier si le parcours existe
        const background = await Background.findByPk(id);
        if (!background) {
            return res.status(responses.NOT_FOUND).json({
                success: false,
                message: "Parcours introuvable"
            });
        }

        let updatedData = { ...req.body };

        // --- 2. UPDATE LOGO (CLOUDINARY) ---
        if (req.files?.logo?.[0]) {
            // Suppression de l'ancien logo sur Cloudinary s'il existe
            if (background.logo && background.logo.public_id) {
                await cloudinary.uploader.destroy(background.logo.public_id);
            }

            // Upload du nouveau logo
            const result = await cloudinary.uploader.upload(req.files.logo[0].path, {
                folder: "logos"
            });
            updatedData.logo = { url: result.secure_url, public_id: result.public_id };

            // Nettoyage du fichier temporaire local
            if (fs.existsSync(req.files.logo[0].path)) {
                fs.unlinkSync(req.files.logo[0].path);
            }
        }

        // --- 3. UPDATE CERTIFICAT (LOCAL) ---
        if (req.files?.certifFile?.[0]) {
            // Suppression de l'ancien certificat local s'il existe
            if (background.certifLink) {
                const oldPath = path.join(__dirname, "../../../", background.certifLink);
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }

            const file = req.files.certifFile[0];
            const dir = "uploads/certificats/";
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

            const fileName = `certif-${Date.now()}-${file.originalname}`;
            const finalPath = path.join(dir, fileName);

            fs.renameSync(file.path, finalPath);
            updatedData.certifLink = `/uploads/certificats/${fileName}`;
        }

        // --- 4. TRAITEMENT DES SKILLS ---
        if (req.body.skills) {
            updatedData.skills = typeof req.body.skills === 'string' 
                ? JSON.parse(req.body.skills) 
                : req.body.skills;
        }

        // --- 5. SAUVEGARDE ---
        await background.update(updatedData);

        return res.status(responses.OK).json({
            success: true,
            message: "Parcours mis à jour avec succès !",
            background
        });

    } catch (error) {
        console.error("Erreur Update: ", error);
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne lors de la mise à jour",
            error: error.message
        });
    }
}

module.exports = updateBackgroundService;