const downloadCvService = require("./download.service");

async function downloadCvController(req, res) {

    try {

        await downloadCvService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error);
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        });
    }
    
}

module.exports = downloadCvController