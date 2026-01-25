const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Project = sequelize.define("Project", 
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false },
        title: { type: DataTypes.STRING, allowNull: false },
        computerView: { type: DataTypes.JSON },
        tabletteView: { type: DataTypes.JSON },
        mobileView: { type: DataTypes.JSON },
        collabTags: { type: DataTypes.JSON },
        tools: { type: DataTypes.JSON },
        description: { type: DataTypes.TEXT },
        type: { type: DataTypes.STRING },
        status: { type: DataTypes.ENUM("ongoing", "terminate") },
        live: { type: DataTypes.STRING },
        github: { type: DataTypes.STRING },

    },
    {
        tableName: "projects",
        timestamps: true
    }
)

module.exports = Project