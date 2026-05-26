const { sequelize, DataTypes, MongooseCompatibleModel } = require('../database');

class DashboardStats extends MongooseCompatibleModel {}

DashboardStats.init({
  _id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => require('crypto').randomUUID()
  },
  languages: { type: DataTypes.INTEGER, defaultValue: 0 },
  genres: { type: DataTypes.INTEGER, defaultValue: 0 },
  movies: { type: DataTypes.INTEGER, defaultValue: 0 },
  shows: { type: DataTypes.INTEGER, defaultValue: 0 },
  sports: { type: DataTypes.INTEGER, defaultValue: 0 },
  liveTv: { type: DataTypes.INTEGER, defaultValue: 0 },
  users: { type: DataTypes.INTEGER, defaultValue: 0 },
  transactions: { type: DataTypes.INTEGER, defaultValue: 0 },
  revenue: { type: DataTypes.JSON, defaultValue: { daily: 0, weekly: 0, monthly: 0, yearly: 0 } }
}, {
  sequelize,
  modelName: 'DashboardStats',
});

module.exports = DashboardStats;
