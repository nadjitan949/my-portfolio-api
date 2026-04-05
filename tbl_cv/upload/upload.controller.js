const responses = require("../../messages/responses");
const uploadCvService = require("./upload.service");

async function uploadCvController(req, res) {

    try {

        await uploadCvService(req, res)
        
    } catch (error) {
        console.log("Erreur: ", error);
        return res.status(responses.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Erreur interne survenue",
            error
        });
    }
    
}

module.exports = uploadCvController