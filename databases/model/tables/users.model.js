const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const User = sequelize.define("User",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false, unique: true },
        firstname: { type: DataTypes.STRING, allowNull: false },
        lastname: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, allowNull: false }
    },
    {
        tableName: "users",
        timestamps: true
    }
)

module.exports = User