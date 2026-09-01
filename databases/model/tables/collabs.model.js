const { DataTypes } = require("sequelize");
const sequelize = require("../../connection/db");

const Collab = sequelize.define("Collab",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false, unique: true, autoIncrement: true },
        fullname: { type: DataTypes.STRING, allowNull: false },
        jobTitle: { type: DataTypes.STRING, allowNull: false },
        link: { type: DataTypes.STRING, unique: true  },
        image: { type: DataTypes.JSON }
    },
    {
        tableName: "collabs",
        timestamps: true,
        indexes: [
            {
                name: "idx_link",
                unique: true,
                fields: ["link"]
            },
        ]
    }
)

module.exports = Collab