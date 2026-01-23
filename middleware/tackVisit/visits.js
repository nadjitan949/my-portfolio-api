
const { Op } = require("sequelize");
const Visit = require("../../databases/model/tables/visits.model");

const trackVisit = async (req, res, next) => {
    try {
        const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
        
        const recentVisit = await Visit.findOne({
            where: {
                ip: ip,
                createdAt: { [Op.gt]: oneHourAgo }
            }
        });

        if (!recentVisit) {
            await Visit.create({
                ip: ip,
                userAgent: req.headers['user-agent'],
                pageVisited: req.originalUrl
            });
        }
    } catch (error) {
        console.error("Erreur tracking visite:", error);
    }
    next()
}

module.exports = trackVisit