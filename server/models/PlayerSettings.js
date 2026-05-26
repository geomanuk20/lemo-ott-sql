const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class PlayerSettings extends MongooseCompatibleModel {}

PlayerSettings.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  playerStyle: { type: DataTypes.STRING, defaultValue: 'Clasic Dark' },
  vectorIcons: { type: DataTypes.STRING, defaultValue: 'NO' },
  autoplay: { type: DataTypes.STRING, defaultValue: 'NO' },
  rewindForward: { type: DataTypes.STRING, defaultValue: 'YES' },
  watermark: { type: DataTypes.STRING, defaultValue: 'YES' },
  watermarkLogo: { type: DataTypes.STRING, defaultValue: 'upload/player_logo.png' },
  watermarkPosition: { type: DataTypes.STRING, defaultValue: 'Top Right' },
  watermarkUrl: { type: DataTypes.STRING, defaultValue: '#' },
  theoplayerLicense: { type: DataTypes.STRING, defaultValue: '' },
  theoplayerLibrary: { type: DataTypes.STRING, defaultValue: 'https://cdn.jsdelivr.net/npm/theoplayer@6.0.0/' }
}, {
  sequelize,
  modelName: 'PlayerSettings',
});

module.exports = PlayerSettings;
