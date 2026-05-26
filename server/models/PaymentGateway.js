const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class PaymentGateway extends MongooseCompatibleModel {}

PaymentGateway.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  name: { type: DataTypes.STRING, allowNull: false },
  logo: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  settings: { type: DataTypes.JSON, defaultValue: {} }
}, {
  sequelize,
  modelName: 'PaymentGateway',
});

module.exports = PaymentGateway;
