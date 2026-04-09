module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.FLOAT, allowNull: false },
    category: { type: DataTypes.STRING, allowNull: true },
    categorySlug: { type: DataTypes.STRING, allowNull: true },
    colors: { type: DataTypes.JSON, allowNull: true },
    images: { type: DataTypes.JSON, allowNull: true },
    stock: { type: DataTypes.INTEGER, defaultValue: 1 }
  }, {
    tableName: 'products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'modified_at'
  })
  return Product
}
