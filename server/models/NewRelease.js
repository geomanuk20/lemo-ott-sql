const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class NewRelease extends MongooseCompatibleModel {}

NewRelease.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  sortInfo: DataTypes.STRING,
  upcoming: { type: DataTypes.STRING, defaultValue: 'No' },
  access: { type: DataTypes.STRING, defaultValue: 'Paid' },
  language: { type: DataTypes.STRING, allowNull: false },
  genres: { type: DataTypes.JSON, defaultValue: [] },
  actors: { type: DataTypes.JSON, defaultValue: [] },
  directors: { type: DataTypes.JSON, defaultValue: [] },
  imdbRating: DataTypes.STRING,
  contentRating: { type: DataTypes.STRING, defaultValue: '16+' },
  releaseYear: DataTypes.INTEGER,
  duration: DataTypes.STRING,
  poster: DataTypes.STRING,
  thumbnail: DataTypes.STRING,
  banner: DataTypes.STRING,
  trailerUrl: DataTypes.STRING,
  videoType: { type: DataTypes.STRING, defaultValue: 'Local' },
  videoQuality: { type: DataTypes.STRING, defaultValue: '8K Ultra HD' },
  videoFile: DataTypes.STRING,
  videoFile480: DataTypes.STRING,
  videoFile720: DataTypes.STRING,
  videoFile1080: DataTypes.STRING,
  subtitlesActive: { type: DataTypes.STRING, defaultValue: 'Inactive' },
  subtitles: { type: DataTypes.JSON, defaultValue: [] },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  seoTitle: DataTypes.STRING,
  metaDescription: DataTypes.TEXT,
  keywords: DataTypes.STRING,
  imdbId: DataTypes.STRING,
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  sequelize,
  modelName: 'NewRelease',
});

module.exports = NewRelease;
