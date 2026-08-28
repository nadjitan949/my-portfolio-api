const Groq = require("groq-sdk");
require("dotenv").config()

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY }); // ou mets ta clé en dur juste pour tester

async function listModels() {
  try {
    const list = await groq.models.list();
    console.log("Modèles disponibles :", list.data.map(m => m.id));
  } catch (error) {
    console.error("Erreur :", error.message);
  }
}

listModels();