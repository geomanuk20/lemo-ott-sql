const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Slider extends MongooseCompatibleModel {}

Slider.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  image: { type: DataTypes.STRING, defaultValue: '' },
  contentType: { type: DataTypes.STRING, defaultValue: 'Image' },
  videoUrl: { type: DataTypes.STRING, defaultValue: '' },
  section: { type: DataTypes.STRING, defaultValue: 'Main Slider' },
  postType: { type: DataTypes.STRING, defaultValue: '' },
  contentId: { type: DataTypes.STRING, defaultValue: '' },
  displayOn: { type: DataTypes.JSON, defaultValue: ['Home'] },
  imdbRating: { type: DataTypes.STRING, defaultValue: '' },
  releaseYear: { type: DataTypes.STRING, defaultValue: '' },
  duration: { type: DataTypes.STRING, defaultValue: '' },
  videoQuality: { type: DataTypes.STRING, defaultValue: '8K Ultra HD' },
  ccActive: { type: DataTypes.STRING, defaultValue: 'Yes' },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  link: { type: DataTypes.STRING, defaultValue: '' }
}, {
  sequelize,
  modelName: 'Slider',
});

module.exports = Slider;
