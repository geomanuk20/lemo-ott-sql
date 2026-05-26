const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class Transaction extends MongooseCompatibleModel {}

Transaction.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  plan: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.STRING, allowNull: false },
  gateway: { type: DataTypes.STRING, allowNull: false },
  paymentId: { type: DataTypes.STRING, allowNull: false, unique: true },
  paymentDate: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'Completed' },
  userId: { type: DataTypes.STRING },
  planId: { type: DataTypes.STRING },
  couponCode: { type: DataTypes.STRING }
}, {
  sequelize,
  modelName: 'Transaction',
});

module.exports = Transaction;
