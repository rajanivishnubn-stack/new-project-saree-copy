const { Sequelize, DataTypes } = require('sequelize')
const env = process.env.NODE_ENV || 'development'
const config = require('../config/config')[env]

const sequelize = new Sequelize(config.database, config.username, config.password, config)

const db = { sequelize, Sequelize, DataTypes }

// models
db.users = require('./users')(sequelize, DataTypes)
db.Product = require('./product')(sequelize, DataTypes)
db.Order = require('./order')(sequelize, DataTypes)

// set up associations if defined
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db)
  }
})

module.exports = db
