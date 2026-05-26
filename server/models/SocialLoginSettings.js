const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class SocialLoginSettings extends MongooseCompatibleModel {}

SocialLoginSettings.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  googleLogin: { type: DataTypes.STRING, defaultValue: 'ON' },
  googleClientId: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' },
  googleSecret: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' },
  
  facebookLogin: { type: DataTypes.STRING, defaultValue: 'OFF' },
  facebookAppId: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' },
  facebookClientSecret: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' }
}, {
  sequelize,
  modelName: 'SocialLoginSettings',
});

module.exports = SocialLoginSettings;
