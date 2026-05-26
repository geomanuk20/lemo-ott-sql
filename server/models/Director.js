const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Director extends MongooseCompatibleModel {}

Director.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  name: { type: DataTypes.STRING, allowNull: false },
  bio: DataTypes.TEXT,
  placeOfBirth: DataTypes.STRING,
  birthday: DataTypes.STRING,
  image: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: 'Active' }
}, {
  sequelize,
  modelName: 'Director',
});

module.exports = Director;
