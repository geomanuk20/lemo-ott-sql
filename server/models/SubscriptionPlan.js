const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class SubscriptionPlan extends MongooseCompatibleModel {}

SubscriptionPlan.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  planName: { type: DataTypes.STRING, allowNull: false },
  duration: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.STRING, allowNull: false },
  deviceLimit: { type: DataTypes.STRING, allowNull: false },
  ads: { type: DataTypes.STRING, defaultValue: 'OFF' },
  streamingQuality: { type: DataTypes.STRING, defaultValue: 'HD' },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  getStarted: { type: DataTypes.STRING, defaultValue: 'ON' }
}, {
  sequelize,
  modelName: 'SubscriptionPlan',
});

module.exports = SubscriptionPlan;
