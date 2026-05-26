const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Coupon extends MongooseCompatibleModel {}

Coupon.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  couponCode: { type: DataTypes.STRING, allowNull: false, unique: true },
  couponPercentage: { type: DataTypes.INTEGER, allowNull: false },
  usersAllow: { type: DataTypes.INTEGER, allowNull: false },
  couponUsed: { type: DataTypes.INTEGER, defaultValue: 0 },
  expiryDate: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  showOnFrontend: { type: DataTypes.STRING, defaultValue: 'ON' }
}, {
  sequelize,
  modelName: 'Coupon',
});

module.exports = Coupon;
