const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class SportsCategory extends MongooseCompatibleModel {}

SportsCategory.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  name: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  sequelize,
  modelName: 'SportsCategory',
});

module.exports = SportsCategory;
