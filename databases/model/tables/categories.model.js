const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Category = sequelize.define("Category",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, unique: true, allowNull: false, autoIncrement: true },
        name: { type: DataTypes.STRING, allowNull: false },
        icone: { type: DataTypes.STRING },
        active: { type: DataTypes.BOOLEAN, defaultValue: false }
    },
    {
        tableName: "categories",
        timestamps: true,
        indexes: [
            {
                name: "uniq_category_name",
                unique: true,
                fields: ["name"]
            },
        ]
    }
)

module.exports = Category