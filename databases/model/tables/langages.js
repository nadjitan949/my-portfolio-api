const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Langage = sequelize.define("Langage",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false, unique: true },
        name: { type: DataTypes.STRING, allowNull: false },
        icone: { type: DataTypes.JSON, allowNull: true }
    },
    {
        tableName: "languages",
        timestamps: true,
        indexes: [
            {
                name: "uniq_language_name",
                unique: true,
                fields: ["name"]
            },
        ]
    }
)

module.exports = Langage