const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class GeneralSettings extends MongooseCompatibleModel {}

GeneralSettings.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  siteName: { type: DataTypes.STRING, defaultValue: 'Viaavi Streaming - Watch TV Shows, Movies Online' },
  siteLogo: { type: DataTypes.STRING, defaultValue: '' },
  siteFavicon: { type: DataTypes.STRING, defaultValue: '' },
  email: { type: DataTypes.STRING, defaultValue: 'info@viavilab.com' },
  description: { type: DataTypes.TEXT, defaultValue: 'Viaavi Streaming is Best Script for Streaming Website & Application...' },
  siteKeywords: { type: DataTypes.STRING, defaultValue: 'Video Streaming, Streaming Website...' },
  headerCode: { type: DataTypes.TEXT, defaultValue: '' },
  footerCode: { type: DataTypes.TEXT, defaultValue: '' },
  copyrightText: { type: DataTypes.STRING, defaultValue: 'Copyright © 2024 www.viaviweb.com All Rights Reserved.' },
  
  defaultTimezone: { type: DataTypes.STRING, defaultValue: '(UTC+05:30) Asia/Kolkata' },
  defaultLanguage: { type: DataTypes.STRING, defaultValue: 'English' },
  siteStyling: { type: DataTypes.STRING, defaultValue: 'Style 6' },
  currencyCode: { type: DataTypes.STRING, defaultValue: 'USD - US Dollar' },
  
  tmdbApiToken: { type: DataTypes.STRING, defaultValue: 'Hidden in Demo' },
  tmdbApiLanguage: { type: DataTypes.STRING, defaultValue: 'English (United States)' },
  
  facebookUrl: { type: DataTypes.STRING, defaultValue: 'https://www.facebook.com/viaviweb/' },
  twitterUrl: { type: DataTypes.STRING, defaultValue: 'https://twitter.com/viaviwebtech/' },
  instagramUrl: { type: DataTypes.STRING, defaultValue: 'https://www.instagram.com/viaviwebtech/' },
  
  googlePlayUrl: { type: DataTypes.STRING, defaultValue: 'https://play.google.com/store/apps/dev?id=71574785' },
  appleStoreUrl: { type: DataTypes.STRING, defaultValue: 'https://apps.apple.com/in/developer/vishal-pamar/id1' },
  
  gdprConsent: { type: DataTypes.STRING, defaultValue: 'Active' },
  gdprTitle: { type: DataTypes.STRING, defaultValue: 'This website is using cookies' },
  gdprText: { type: DataTypes.TEXT, defaultValue: 'We use them to give you the best experience...' },
  gdprPrivacyUrl: { type: DataTypes.STRING, defaultValue: '#' }
}, {
  sequelize,
  modelName: 'GeneralSettings',
});

module.exports = GeneralSettings;
