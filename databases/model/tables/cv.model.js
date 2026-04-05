const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Cv = sequelize.define("Cv",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false, autoIncrement: true, unique: true },
        url: { type: DataTypes.STRING, allowNull: false },
        path: { type: DataTypes.STRING, allowNull: false },
        filename: { type: DataTypes.STRING, allowNull: false }
    },
    {
        timestamps: true,
        tableName: 'cv'
    }
)

module.exports = Cv