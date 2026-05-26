const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class SportsVideo extends MongooseCompatibleModel {}

SportsVideo.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  poster: { type: DataTypes.STRING },
  landscapePoster: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
  access: { type: DataTypes.STRING, defaultValue: 'Paid' },
  date: { type: DataTypes.STRING },
  duration: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  videoType: { type: DataTypes.STRING, defaultValue: 'Local' },
  videoQuality: { type: DataTypes.STRING, defaultValue: 'Active' },
  videoFile: { type: DataTypes.STRING },
  videoFile480: { type: DataTypes.STRING },
  videoFile720: { type: DataTypes.STRING },
  videoFile1080: { type: DataTypes.STRING },
  downloadable: { type: DataTypes.STRING, defaultValue: 'Inactive' },
  downloadUrl: { type: DataTypes.STRING },
  subtitlesActive: { type: DataTypes.STRING, defaultValue: 'Inactive' },
  seoTitle: { type: DataTypes.STRING },
  metaDescription: { type: DataTypes.TEXT },
  keywords: { type: DataTypes.STRING },
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  sequelize,
  modelName: 'SportsVideo',
});

module.exports = SportsVideo;
