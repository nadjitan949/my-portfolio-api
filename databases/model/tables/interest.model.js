const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Interest = sequelize.define("Interest",
    {
        id: { type: DataTypes.INTEGER, unique: true, primaryKey: true, autoIncrement: true, allowNull: false },
        media: { type: DataTypes.STRING, allowNull: false },
        contact: { type: DataTypes.STRING, allowNull: false },
        message: { type: DataTypes.TEXT, allowNull: false },
        isOpen: { type: DataTypes.BOOLEAN, defaultValue: false }
    },
    {
        tableName: "interests",
        timestamps: true,
        indexes: [
            {
                name: "idx_serviceId",
                fields: ["serviceId"]
            },
        ]
    }
)

module.exports = Interest