const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Me = sequelize.define("Me",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false, autoIncrement: true, unique: true },
        email: { type: DataTypes.STRING, unique: true, allowNull: false },
        password: { type: DataTypes.STRING, allowNull: false },
        loginAttempts: { type: DataTypes.INTEGER, defaultValue: 0 },
        blockUntil: { type: DataTypes.DATE }
    },
    {
        tableName: "me",
        timestamps: true,
        indexes: [
            {
                name: "uniq_me_email",
                unique: true,
                fields: ["email"]
            },
        ]
    }
)

module.exports = Me