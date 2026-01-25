const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Service = sequelize.define("Service",
    {
        id: { type: DataTypes.INTEGER, unique: true, autoIncrement: true, allowNull: false, primaryKey: true },
        title: { type: DataTypes.STRING, allowNull: false },
        image: { type: DataTypes.JSON },
        description: { type: DataTypes.TEXT, allowNull: false },
        details: { type: DataTypes.TEXT, allowNull: false }
    },
    {
        tableName: "services",
        timestamps: true,
        indexes: [
            {
                name: "uniq_service_title",
                unique: true,
                fields: ["title"]
            },
        ]
    }
)

module.exports = Service