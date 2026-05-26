const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class TVCategory extends MongooseCompatibleModel {}

TVCategory.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  name: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
  sequelize,
  modelName: 'TVCategory',
});

module.exports = TVCategory;
