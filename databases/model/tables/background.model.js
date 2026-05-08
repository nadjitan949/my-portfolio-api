const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Background = sequelize.define('Background', 
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, allowNull: false, primaryKey: true, unique: true },
        type: { type: DataTypes.ENUM('work', 'school'), allowNull: false },
        title: { type: DataTypes.STRING, allowNull: false },
        organization: { type: DataTypes.STRING, allowNull: false },
        location: { type: DataTypes.STRING, allowNull: false },
        period: { type: DataTypes.STRING, allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: false },
        logo: {type: DataTypes.JSON, allowNull: false},
        skills: { type: DataTypes.JSON },
        certifLink: { type: DataTypes.STRING },
        website: { type: DataTypes.STRING }

    },
    {
        tableName: 'backgrounds',
        timestamps: true
    }
)

module.exports = Background