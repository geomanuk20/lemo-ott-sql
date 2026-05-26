const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');
const bcrypt = require('bcryptjs');

class User extends MongooseCompatibleModel {
  async comparePassword(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
  }
}

User.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: 'customer'
  },
  name: { type: DataTypes.STRING, defaultValue: '' },
  phone: { type: DataTypes.STRING, defaultValue: '' },
  profileImage: { type: DataTypes.STRING, defaultValue: '' },
  status: { type: DataTypes.STRING, defaultValue: 'Active' },
  subscriptionPlan: { type: DataTypes.STRING, defaultValue: 'Basic Plan' },
  expiryDate: { type: DataTypes.STRING, defaultValue: '2099-12-31' },
  authProvider: { type: DataTypes.STRING, defaultValue: 'Email' },
  isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false },
  resetToken: { type: DataTypes.STRING, defaultValue: null },
  resetTokenExpiry: { type: DataTypes.DATE, defaultValue: null },
  
  // Stored as JSON columns to map directly to Mongoose nested arrays of objects
  watchlist: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  activeSessions: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  deviceHistory: {
    type: DataTypes.JSON,
    defaultValue: []
  }
}, {
  sequelize,
  modelName: 'User',
});

// Hash password before saving if it has been modified
User.beforeSave(async (user) => {
  if (user.changed('password')) {
    user.password = await bcrypt.hash(user.password, 10);
  }
});

module.exports = User;
