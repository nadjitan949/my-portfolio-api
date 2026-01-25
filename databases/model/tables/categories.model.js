const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Category = sequelize.define("Category",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, unique: true, allowNull: false, autoIncrement: true },
        name: { type: DataTypes.STRING, allowNull: false },
        icone: { type: DataTypes.STRING },
        active: { type: DataTypes.BOOLEAN, defaultValue: false }
    }
)

module.exports = Category