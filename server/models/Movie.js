const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Movie extends MongooseCompatibleModel {}

Movie.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  imdbId: DataTypes.STRING,
  title: { type: DataTypes.STRING, allowNull: false },
  contentType: { type: DataTypes.STRING, defaultValue: 'Movie' },
  description: DataTypes.TEXT,
  sortInfo: DataTypes.STRING,
  upcoming: { type: DataTypes.STRING, defaultValue: 'No' },
  seriesAccess: { type: DataTypes.STRING, defaultValue: 'Paid' },
  access: { type: DataTypes.STRING, defaultValue: 'Paid' }, // Legacy support
  language: { type: DataTypes.STRING, allowNull: false },
  imdbRating: DataTypes.STRING,
  contentRating: { type: DataTypes.STRING, defaultValue: '16+' },
  releaseDate: DataTypes.DATE,
  duration: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  
  thumbnail: DataTypes.STRING,
  poster: DataTypes.STRING,
  trailerUrl: DataTypes.STRING,
  videoType: { type: DataTypes.STRING, defaultValue: 'Local' },
  videoQuality: { type: DataTypes.STRING, defaultValue: '8K Ultra HD' },
  videoFile: DataTypes.STRING,
  videoFile480: DataTypes.STRING,
  videoFile720: DataTypes.STRING,
  videoFile1080: DataTypes.STRING,
  
  downloadable: { type: DataTypes.STRING, defaultValue: 'Inactive' },
  downloadUrl: DataTypes.STRING,
  
  subtitlesActive: { type: DataTypes.STRING, defaultValue: 'Inactive' },
  
  // JSON arrays
  genres: { type: DataTypes.JSON, defaultValue: [] },
  actors: { type: DataTypes.JSON, defaultValue: [] },
  directors: { type: DataTypes.JSON, defaultValue: [] },
  subtitles: { type: DataTypes.JSON, defaultValue: [] },
  
  seoTitle: DataTypes.STRING,
  metaDescription: DataTypes.TEXT,
  keywords: DataTypes.STRING,
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  sequelize,
  modelName: 'Movie',
});

module.exports = Movie;
