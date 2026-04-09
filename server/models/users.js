module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('users', {
    userId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: { type: DataTypes.STRING, allowNull: false },
    // AES-encrypted email (stored as base64 string containing IV + ciphertext)
    email: { type: DataTypes.TEXT, allowNull: false },
    // One-way hash of the email used for lookups and uniqueness
    hashedEmail: { type: DataTypes.STRING(128), allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.TEXT, allowNull: true },
    cell: { type: DataTypes.STRING, allowNull: true }
  }, {
    tableName: 'users',
    timestamps: true,
    // Map Sequelize createdAt/updatedAt to existing DB columns
    createdAt: 'created_at',
    updatedAt: 'modified_at'
  })
  return User
}
