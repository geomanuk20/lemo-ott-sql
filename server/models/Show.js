const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Show extends MongooseCompatibleModel {}

Show.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  sortInfo: DataTypes.STRING,
  upcoming: { type: DataTypes.STRING, defaultValue: 'No' },
  seriesAccess: { type: DataTypes.STRING, defaultValue: 'Paid' },
  language: { type: DataTypes.STRING, allowNull: false },
  genres: { type: DataTypes.JSON, defaultValue: [] },
  actors: { type: DataTypes.JSON, defaultValue: [] },
  directors: { type: DataTypes.JSON, defaultValue: [] },
  imdbRating: DataTypes.STRING,
  contentRating: { type: DataTypes.STRING, defaultValue: '16+' },
  poster: DataTypes.STRING,
  thumbnail: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  releaseYear: DataTypes.INTEGER,
  videoQuality: { type: DataTypes.STRING, defaultValue: '4K Ultra HD' },
  seoTitle: DataTypes.STRING,
  metaDescription: DataTypes.TEXT,
  keywords: DataTypes.STRING,
  imdbId: DataTypes.STRING,
  rating: { type: DataTypes.STRING, defaultValue: '4.8' },
  contentType: { type: DataTypes.STRING, defaultValue: 'TV Show' },
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  sequelize,
  modelName: 'Show',
});

module.exports = Show;
