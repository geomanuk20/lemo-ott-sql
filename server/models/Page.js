const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Page extends MongooseCompatibleModel {}

Page.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  content: { type: DataTypes.TEXT },
  status: { type: DataTypes.STRING, defaultValue: 'Active' }
}, {
  sequelize,
  modelName: 'Page',
});

module.exports = Page;
