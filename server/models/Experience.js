const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Experience extends MongooseCompatibleModel {}

Experience.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.STRING, allowNull: false },
  icon: { type: DataTypes.STRING, defaultValue: 'Globe' },
  order: { type: DataTypes.INTEGER, defaultValue: 0 },
  status: { type: DataTypes.STRING, defaultValue: 'Active' }
}, {
  sequelize,
  modelName: 'Experience',
});

module.exports = Experience;
