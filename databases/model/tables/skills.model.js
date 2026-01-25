const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Skill = sequelize.define("Skill", 
    {
        id: { type: DataTypes.INTEGER, unique: true, allowNull: false, autoIncrement: true, primaryKey: true },
        name: { type: DataTypes.STRING, allowNull: false },
        image: { type: DataTypes.JSON },
        level: { type: DataTypes.ENUM("debutant", "intermediaire", "avance" ,"maitrise", "expert") },
        description: { type: DataTypes.TEXT, allowNull: false }
    },
    {
        tableName: "skills",
        timestamps: true,
        indexes: [
            {
                name: "idx_skills_name",
                unique: true,
                fields: ["name"]
            },
        ]
    }
)

module.exports = Skill