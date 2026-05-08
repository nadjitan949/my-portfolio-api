const Background = require("../../databases/model/tables/background.model")
const responses = require("../../messages/responses")
const cloudinary = require("../../config/cloudinary")
const fs = require("fs");
const path = require("path");

async function createBackgroundService(req, res) {

    try {

        const { title } = req.body

        const existBackground = await Background.findOne({ where: { title } })
        if (existBackground) {
            return res.status(responses.CONFLICT).json({
                success: false,
                message: "Cet parcour existe déjà",
                existBackground
            })
        }

        let uploadedImage = null
        if (req.files?.logo?.[0]) {
            const result = await cloudinary.uploader.upload(req.files.logo[0].path, {
                folder: "logos"
            })
            uploadedImage = { url: result.secure_url, public_id: result.public_id }
        }

        // --- 2. CERTIFICAT -> STOCKAGE LOCAL ---
        let certifPathUrl = null;
        if (req.files?.certifFile?.[0]) {
            const file = req.files.certifFile[0];
            const dir = "uploads/certificats/";

            // On s'assure que le dossier existe
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

            const fileName = `certif-${Date.now()}-${file.originalname}`;
            const finalPath = path.join(dir, fileName);

            // On déplace le fichier du dossier temporaire vers le dossier local final
            fs.renameSync(file.path, finalPath);

            certifPathUrl = `/uploads/certificats/${fileName}`;
        }

        const newBackground = await Background.create({
            ...req.body,
            skills: typeof req.body.skills === 'string' ? JSON.parse(req.body.skills) : req.body.skills,
            certifLink: certifPathUrl,
            logo: uploadedImage
        })

        return res.status(responses.CREATED).json({
            success: true,
            message: "Nouveau parcourt crée !",
            newBackground
        })

    } catch (error) {
        console.log("Erreur: ", error)
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenus",
            error
        })
    }

}

module.exports = createBackgroundService