const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class SMTPSettings extends MongooseCompatibleModel {}

SMTPSettings.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  host: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' },
  port: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' },
  email: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' },
  password: { type: DataTypes.STRING, defaultValue: '************' },
  encryption: { type: DataTypes.STRING, defaultValue: 'SSL' }
}, {
  sequelize,
  modelName: 'SMTPSettings',
});

module.exports = SMTPSettings;
