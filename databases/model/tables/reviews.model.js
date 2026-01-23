const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Review = sequelize.define("Review",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, unique: true, allowNull: false },
        author: { type: DataTypes.STRING, allowNull: false },
        rating: { type: DataTypes.INTEGER, allowNull: false },
        content: { type: DataTypes.TEXT, allowNull: false },
    },
    {
        tableName: "reviews",
        timestamps: true
    }
)

module.exports = Review