module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    orderId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    total: { type: DataTypes.FLOAT, allowNull: false },
    cartJson: { type: DataTypes.TEXT, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'pending' }
  }, {
    tableName: 'orders',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'modified_at'
  })

  Order.associate = (models) => {
    Order.belongsTo(models.users, { foreignKey: 'userId' })
  }

  return Order
}
