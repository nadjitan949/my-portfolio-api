const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Feedback = sequelize.define("Feedback",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false, unique: true },
        author: { type: DataTypes.STRING, allowNull: false },
        jobTitle: { type: DataTypes.STRING, allowNull: false },
        content: { type: DataTypes.TEXT, allowNull: false },
        image: { type: DataTypes.JSON },

    },
    {
        tableName: "feedbacks",
        timestamps: true
    }
)

module.exports = Feedback