const { Sequelize, DataTypes, Model } = require('sequelize');
const path = require('path');

const dialect = process.env.DB_DIALECT || 'mysql';

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: dialect,
    logging: false, // Turn on console.log if you want to see all SQL statements
    define: {
      timestamps: true,
    }
  }
);

console.log(`Initializing Sequelize connection to database: ${process.env.DB_NAME} on host: ${process.env.DB_HOST}`);

// Mongoose-like Query helper class to support method chaining (.sort, .limit, .lean, .populate)
class SequelizeQuery {
  constructor(model, method, query = {}) {
    this.model = model;
    this.method = method;
    this.query = query;
    this.options = {};

    // Standardize query into Sequelize `where` format
    if (query && Object.keys(query).length > 0) {
      // In MongoDB, `{ email: 'admin@video.com' }` is directly mapped
      // For some cases, if query has an ID key like `_id`, we match it
      this.options.where = { ...query };
    } else {
      this.options.where = {};
    }
  }

  sort(sortObj) {
    if (sortObj && typeof sortObj === 'object') {
      const order = Object.entries(sortObj).map(([key, val]) => {
        const dir = (val === -1 || val === 'desc' || val === 'DESC') ? 'DESC' : 'ASC';
        return [key, dir];
      });
      this.options.order = order;
    }
    return this;
  }

  limit(num) {
    this.options.limit = parseInt(num);
    return this;
  }

  lean() {
    this.options.raw = true;
    this.options.nest = true;
    return this;
  }

  populate(fields) {
    // Eager loading / associations are manual in Sequelize, so this is a no-op fallback
    return this;
  }

  maxTimeMS(ms) {
    return this;
  }

  exec() {
    return this;
  }

  // Make it thenable so it acts exactly like a Promise when awaited
  async then(resolve, reject) {
    try {
      let result;
      if (this.method === 'find') {
        result = await this.model.findAll(this.options);
        if (!this.options.raw) {
          result = result.map(item => {
            // Inject helper methods to Sequelize instances for Mongoose compatibility
            item.lean = function() { return this.get({ plain: true }); };
            item.populate = function() { return this; };
            return item;
          });
        }
      } else if (this.method === 'findOne') {
        const res = await this.model.findAll({ ...this.options, limit: 1 });
        result = res.length > 0 ? res[0] : null;
        if (result && !this.options.raw) {
          result.lean = function() { return this.get({ plain: true }); };
          result.populate = function() { return this; };
        }
      }
      resolve(result);
    } catch (err) {
      if (reject) reject(err);
      else throw err;
    }
  }
}

// Base Model class that implements Mongoose-compatible static methods
class MongooseCompatibleModel extends Model {
  // Model.find(query) -> returns chainable query object
  static find(query = {}) {
    return new SequelizeQuery(this, 'find', query);
  }

  // Model.findOne(query) -> returns chainable query object
  static findOne(query = {}) {
    return new SequelizeQuery(this, 'findOne', query);
  }

  // Model.findById(id)
  static async findById(id) {
    if (!id) return null;
    const result = await this.findByPk(id.toString());
    if (result) {
      result.lean = function() { return this.get({ plain: true }); };
      result.populate = function() { return this; };
    }
    return result;
  }

  // Model.findByIdAndUpdate(id, updateData, options)
  static async findByIdAndUpdate(id, updateData, options = {}) {
    if (!id) return null;
    const instance = await this.findByPk(id.toString());
    if (!instance) return null;
    await instance.update(updateData);
    return instance;
  }

  // Model.findByIdAndDelete(id)
  static async findByIdAndDelete(id) {
    if (!id) return null;
    const instance = await this.findByPk(id.toString());
    if (!instance) return null;
    await instance.destroy();
    return instance;
  }

  // Model.countDocuments(query)
  static async countDocuments(query = {}) {
    const options = {};
    if (query && Object.keys(query).length > 0) {
      options.where = query;
    }
    return await this.count(options);
  }

  // Model.insertMany(array)
  static async insertMany(array) {
    return await this.bulkCreate(array);
  }

  // Instance save compatibility helper
  async save() {
    return await super.save();
  }
}

module.exports = {
  sequelize,
  Sequelize,
  DataTypes,
  MongooseCompatibleModel
};
