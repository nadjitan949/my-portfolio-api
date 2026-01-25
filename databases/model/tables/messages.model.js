const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Message = sequelize.define("Message",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false },
        author: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, allowNull: false },
        content: { type: DataTypes.TEXT, allowNull: false },
        isOpened: { type: DataTypes.BOOLEAN, defaultValue: false }
    },
    {
        tableName: "messages",
        timestamps: true,
    }
)

module.exports = Message