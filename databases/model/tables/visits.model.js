const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Visit = sequelize.define("Visit",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false, unique: true },
        ip: { type: DataTypes.STRING, allowNull: false },
        userAgent: { type: DataTypes.STRING },
        pageVisited: { type: DataTypes.STRING, defaultValue: "/" }
    },
    {
        tableName: "visits",
        timestamps: true
    }
)

module.exports = Visit