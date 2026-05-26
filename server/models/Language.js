const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Language extends MongooseCompatibleModel {}

Language.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  status: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  sequelize,
  modelName: 'Language',
});

module.exports = Language;
