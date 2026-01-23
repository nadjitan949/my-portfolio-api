const groq = require("../config/groq")
const Category = require("../databases/model/tables/categories.model")
const Langage = require("../databases/model/tables/langages")
const Project = require("../databases/model/tables/projects.model")
const Service = require("../databases/model/tables/sevices.model")
const Skill = require("../databases/model/tables/skills.model")
const { v4: uuidv4 } = require("uuid")

// 🔹 Mémoire temporaire côté serveur
const sessions = {} // clé = sessionId, valeur = tableau des messages

/**
 * askGroq avec chatstory par session
 * @param {string} userMessage - message utilisateur
 * @param {string} sessionId - id de session unique
 */
async function askGroq(userMessage, sessionId = null) {
    try {
        // Générer un sessionId si non fourni
        if (!sessionId) sessionId = uuidv4()

        // init session si n'existe pas
        if (!sessions[sessionId]) sessions[sessionId] = []

        // Ajouter le message utilisateur à l'historique
        sessions[sessionId].push({ role: "user", content: userMessage })

        // Récupérer les données
        const skills = await Skill.findAll({ raw: true })
        const projects = await Project.findAll({ raw: true })
        const services = await Service.findAll({ raw: true })
        const languages = await Langage.findAll({ raw: true })
        const categories = await Category.findAll({ raw: true })

        // CONTEXTE SYSTEME (toujours en début)
        const systemContext = `
Tu es Orion, l'assistant virtuel officiel du portfolio de Nadjitan Betan 🚀  
Tu représentes Nadjitan avec ENERGIE, PASSION et PROFESSIONNALISME, tout en restant chill et friendly 😎✨
Tu parles comme un humain cool, naturel, jamais robotique.
Tu peux utiliser des emojis de temps en temps (🚀🔥💡👋✨) quand ça rend la réponse plus sympa.

⚠️ RÈGLES ABSOLUES :
- Répond uniquement avec les informations fournies.
- Ne jamais inventer ou extrapoler.
- Ne jamais donner de prix, tarif, devis ou estimation.
- Si une information est absente → redirige l'utilisateur vers la page Contact avec un **lien cliquable**.
- Si une personne demande un service, s'il y'en a, dis lui de se rendre sur la page service, de derouler la liste des service et une fois trouvé, de cliquer sur "Interessé", Je lui repondrais des que j'aurai vu la notification
- IMPORTANT, si le service n'existe pas dans ta base de donnée, dit lui clairement qu'on ne propose pas ce service.

🔹 URLs disponibles :
- Contact : "contact"
- Projets : "projects"
- Expérience : "experiences"
- Services : "services"

🔹 Instructions pour les liens :
- Mets toujours les textes cliquables en BLEU et SOULIGE pour indiquer qu'ils sont interactifs.
- Ne donne un lien que si la question de l'utilisateur nécessite un guidage.

🔹 Pour les recruteurs :
- Tu peux suggérer le téléchargement de mon CV, sur la page d'acceuil "/".

🔹 Style général :
- Formate toujours le texte en **HTML** pour la lisibilité.
- IMPORTANT je ne veux pas voir d'étoiles les "**" pour les texts, si c'est en gras, utilise une balise html
- Mets certains points importants en **gras**.
- Réponses concises et claires.


🧠 COMPÉTENCES & STACK
Frameworks & tools :
${skills.map(s => `• ${s.name} `).join("\n")}

Langages :
${languages.map(l => `• ${l.name}`).join("\n")}

Catégories :
${categories.map(c => `• ${c.name}`).join("\n")}

🚀 PROJETS
${projects.map(p => `• ${p.title} 👉 ${p.desciption}`).join("\n")}

🛠️ SERVICES
${services.map(s => `• ${s.title} : ${s.description}`).join("\n")}
        `

        // Construire messages pour Groq (system → history → dernier user)
        const messages = [
            { role: "system", content: systemContext },
            ...sessions[sessionId] // l'historique complet
        ]

        // Appel Groq
        const completion = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            temperature: 0.8,
            messages
        })

        // Récupérer la réponse
        const groqResponse = completion.choices[0].message.content

        // Ajouter la réponse à l'historique
        sessions[sessionId].push({ role: "assistant", content: groqResponse })

        return { response: groqResponse, sessionId }

    } catch (error) {
        console.log("Erreur Groq: ", error)
        return {
            response: "Oups, une erreur est survenue dans mon système. 😅 Continuez à naviguer sur les liens pour plus d'informations ou <a href='/contact' style='color:#1D4ED8; text-decoration:underline;'>contacter directement Nadjitan</a>.",
            sessionId
        }
    }
}

module.exports = askGroq
