const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class PlayerAds extends MongooseCompatibleModel {}

PlayerAds.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  defaultAds: { type: DataTypes.STRING, defaultValue: 'VAST, VMAP and IMA' },
  sourceType: { type: DataTypes.STRING, defaultValue: 'URL' },
  sourceUrl: { type: DataTypes.STRING, defaultValue: 'https://cdn.theplayer.com/demos/ads/vast/vast.xml' },
  
  ad1Source: { type: DataTypes.STRING, defaultValue: 'https://cdn.theplayer.com/demos/ads/vast/vast.xml' },
  ad1Timestart: { type: DataTypes.STRING, defaultValue: '00:00:10' },
  ad1TargetLink: { type: DataTypes.STRING, defaultValue: '#' },
  
  ad2Source: { type: DataTypes.STRING, defaultValue: '' },
  ad2Timestart: { type: DataTypes.STRING, defaultValue: '00:30:00' },
  ad2TargetLink: { type: DataTypes.STRING, defaultValue: '#' },
  
  ad3Source: { type: DataTypes.STRING, defaultValue: '' },
  ad3Timestart: { type: DataTypes.STRING, defaultValue: '01:30:00' },
  ad3TargetLink: { type: DataTypes.STRING, defaultValue: '#' }
}, {
  sequelize,
  modelName: 'PlayerAds',
});

module.exports = PlayerAds;
