const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const User = sequelize.define("User",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false, unique: true },
        firstname: { type: DataTypes.STRING, allowNull: false },
        lastname: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, allowNull: false, unique: true },
    },
    {
        tableName: "users",
        timestamps: true,
        indexes: [
            {
                name: "uniq_user_email",
                unique: true,
                fields: ["email"]
            },
        ]
    }
)

module.exports = User