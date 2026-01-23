const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Visit = sequelize.define("Visit",
    {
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