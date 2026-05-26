const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class TVChannel extends MongooseCompatibleModel {}

TVChannel.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  name: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  category: { type: DataTypes.STRING, allowNull: false },
  tvAccess: { type: DataTypes.STRING, defaultValue: 'Paid' },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  streamType: { type: DataTypes.STRING, defaultValue: 'HLS/m3u8 / MPEG-DASH / YouTube / Vimeo' },
  server1Url: { type: DataTypes.STRING },
  server2Url: { type: DataTypes.STRING },
  server3Url: { type: DataTypes.STRING },
  embedCode: { type: DataTypes.TEXT },
  logo: { type: DataTypes.STRING },
  seoTitle: { type: DataTypes.STRING },
  metaDescription: { type: DataTypes.TEXT },
  keywords: { type: DataTypes.STRING },
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  sequelize,
  modelName: 'TVChannel',
});

module.exports = TVChannel;
