// index.js
const express = require("express")
const cors = require("cors")
const sequelize = require("./databases/connection/db")
const appRoute = require("./app.routes")
const User = require("./databases/model/tables/users.model")
const Review = require("./databases/model/tables/reviews.model")
const Feedback = require("./databases/model/tables/feedbacks.model")
const { Category, Skill, Service, Interest } = require("./databases/model/relations/relation.model")
const Langage = require("./databases/model/tables/langages")
const Project = require("./databases/model/tables/projects.model")
const Collab = require("./databases/model/tables/collabs.model")
const Message = require("./databases/model/tables/messages.model")
const Visit = require("./databases/model/tables/visits.model")
const Me = require("./databases/model/tables/me.model")
const Chatbox = require("./databases/model/tables/chats.model")
const Cv = require("./databases/model/tables/cv.model")
const path = require('path')
const Background = require("./databases/model/tables/background.model")
require("dotenv").config()


const app = express()
const port = process.env.PORT || 5000

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(appRoute)

async function connection() {

    try {
        sequelize.authenticate()
        console.log("Connexion réussie")

        sequelize.sync({alter: true})
        console.log("Base de donnée synchronisé")
    } catch (error) {
        console.log("Une erreur s'est produite: ", error)
    }

}
connection()

app.listen(port, () => {
    console.log(`🚀 Serveur lancé sur le port ${port}`)
})
