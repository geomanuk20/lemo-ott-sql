const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Asset extends MongooseCompatibleModel {}

Asset.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  title: { type: DataTypes.STRING, allowNull: false },
  url: { type: DataTypes.STRING, allowNull: false },
  size: { type: DataTypes.STRING },
  dimension: { type: DataTypes.STRING, defaultValue: 'Original' },
  date: { 
    type: DataTypes.STRING, 
    defaultValue: () => new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) 
  }
}, {
  sequelize,
  modelName: 'Asset',
});

module.exports = Asset;
