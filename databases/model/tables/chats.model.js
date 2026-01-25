const { DataTypes } = require("sequelize")
const sequelize = require("../../connection/db")
const { response } = require("express")

const Chatbox = sequelize.define("Chatbox", 
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false },
        sessionId: { type: DataTypes.STRING, allowNull: false },
        question: { type: DataTypes.TEXT, allowNull: false },
        response: { type: DataTypes.TEXT, allowNull: false },
    },
    {
        tableName: "chatbox",
        timestamps: true,
        indexes: [
            {
                name: "idx_session_id",
                fields: ["sessionId"]
            }
        ]
    }
    
)

module.exports = Chatbox