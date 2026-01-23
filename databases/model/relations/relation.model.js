const Category = require("../tables/categories.model");
const Interest = require("../tables/interest.model");
const Service = require("../tables/sevices.model");
const Skill = require("../tables/skills.model");

Category.hasMany(Skill, { foreignKey: "categoryId", onDelete: "CASCADE" })
Skill.belongsTo(Category, { foreignKey: "categoryId" })

Service.hasMany(Interest, { foreignKey: "serviceId" })
Interest.belongsTo(Service, { foreignKey: "serviceId" })

module.exports = { Category, Skill, Service, Interest }

