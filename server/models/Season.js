const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Season extends MongooseCompatibleModel {}

Season.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  showId: { type: DataTypes.STRING, allowNull: false },
  showName: DataTypes.STRING,
  title: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  poster: DataTypes.STRING,
  thumbnail: DataTypes.STRING,
}, {
  sequelize,
  modelName: 'Season',
});

module.exports = Season;
