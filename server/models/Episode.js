const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Episode extends MongooseCompatibleModel {}

Episode.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  imdbId: DataTypes.STRING,
  title: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  access: { type: DataTypes.STRING, defaultValue: 'Paid' },
  showId: { type: DataTypes.STRING, allowNull: false },
  seasonId: { type: DataTypes.STRING },
  imdbRating: DataTypes.STRING,
  releaseDate: DataTypes.DATE,
  duration: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  
  poster: DataTypes.STRING,
  videoType: { type: DataTypes.STRING, defaultValue: 'Local' },
  videoQuality: { type: DataTypes.STRING, defaultValue: 'Active' },
  videoFile: DataTypes.STRING,
  videoFile480: DataTypes.STRING,
  videoFile720: DataTypes.STRING,
  videoFile1080: DataTypes.STRING,
  
  downloadable: { type: DataTypes.STRING, defaultValue: 'Inactive' },
  downloadUrl: DataTypes.STRING,
  
  subtitlesActive: { type: DataTypes.STRING, defaultValue: 'Inactive' },
  subtitles: { type: DataTypes.JSON, defaultValue: [] },
  
  seoTitle: DataTypes.STRING,
  metaDescription: DataTypes.TEXT,
  keywords: DataTypes.STRING
}, {
  sequelize,
  modelName: 'Episode',
});

module.exports = Episode;
