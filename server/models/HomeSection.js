const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class HomeSection extends MongooseCompatibleModel {}

HomeSection.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  sectionType: { type: DataTypes.STRING, defaultValue: '' },
  layout: { type: DataTypes.STRING, defaultValue: 'Slider' },
  limit: { type: DataTypes.INTEGER, defaultValue: 10 },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  order: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
  sequelize,
  modelName: 'HomeSection',
});

module.exports = HomeSection;
