require('dotenv').config()
console.log('🚀 Server starting...')
console.log('Environment:', process.env.NODE_ENV)
console.log('DB Host:', process.env.DB_HOST)

const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const dbModels = require('./models')
const { validate, idParamSchema, productQuerySchema, cartCreateSchema, cartUpdateSchema, authSignupSchema, authLoginSchema, authUpdateSchema, authAddressUpdateSchema, orderCreateSchema } = require('./validation')

const app = express()
const PORT = process.env.PORT || 5001
const JWT_SECRET = process.env.JWT_SECRET || 'secret-keyboard'
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'
const DATA_DIR = path.join(__dirname, 'data')
const DB_FILE = path.join(DATA_DIR, 'db.json')

const defaultProducts = [
  { 
    id: 1, 
    name: 'Pink Mysore Silk Saree', 
    description: 'Elegant pink Mysore silk saree with a golden zari border.', 
    price: 1599.00, 
    category: 'Mysore Silk', 
    categorySlug: 'mysore-silk', 
    colors: ['Pink', 'Red'], 
    images: { 'Pink': 'mysoresilk1', 'Red': 'mysoresilk1_red' }, 
    stock: [12, 10] 
  },
  { 
    id: 2, 
    name: 'Green Mysore Silk Saree', 
    description: 'Lush green Mysore silk saree with floral motifs and fine finish.', 
    price: 1799.00, 
    category: 'Mysore Silk', 
    categorySlug: 'mysore-silk', 
    colors: ['Green', 'Blue'], 
    images: { 'Green': 'mysoresilk2', 'Blue': 'mysoresilk2_blue' }, 
    stock: [9, 8] 
  },
  { 
    id: 3, 
    name: 'Red Kanjivaram Silk Saree', 
    description: 'Traditional red Kanjivaram silk saree with rich gold borders.', 
    price: 2499.00, 
    category: 'Kanjivaram Silk', 
    categorySlug: 'kanjivaram-silk', 
    colors: ['Red', 'Gold'], 
    images: { 'Red': 'mysoresilk3', 'Gold': 'mysoresilk3_gold' }, 
    stock: [7, 6] 
  },
  { 
    id: 4, 
    name: 'Gold Kanjivaram Silk Saree', 
    description: 'Opulent gold-toned Kanjivaram silk saree for weddings and festivals.', 
    price: 2799.00, 
    category: 'Kanjivaram Silk', 
    categorySlug: 'kanjivaram-silk', 
    colors: ['Gold', 'Cream'], 
    images: { 'Gold': 'mysoresilk4', 'Cream': 'mysoresilk4_cream' }, 
    stock: [5, 4] 
  },
  { 
    id: 5, 
    name: 'Ivory Raw Silk Saree', 
    description: 'Soft ivory raw silk saree with subtle contrast borders.', 
    price: 1399.00, 
    category: 'Raw Silk', 
    categorySlug: 'raw-silk', 
    colors: ['Ivory', 'White'], 
    images: { 'Ivory': 'mysoresilk5', 'White': 'mysoresilk5_white' }, 
    stock: [15, 12] 
  },
  { 
    id: 6, 
    name: 'Blue Raw Silk Saree', 
    description: 'Calming blue raw silk saree with modern yet traditional appeal.', 
    price: 1499.00, 
    category: 'Raw Silk', 
    categorySlug: 'raw-silk', 
    colors: ['Blue', 'Navy'], 
    images: { 'Blue': 'mysoresilk6', 'Navy': 'mysoresilk6_navy' }, 
    stock: [10, 9] 
  }
]

function safeJson(value) {
  try { return JSON.parse(JSON.stringify(value)) } catch (err) { return null }
}

function readDb() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true })
    if (!fs.existsSync(DB_FILE)) {
      const initial = { users: [], orders: [], products: defaultProducts }
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8')
      return initial
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8')
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') throw new Error('Invalid db format')
    if (!Array.isArray(parsed.products) || parsed.products.length === 0) parsed.products = defaultProducts
    parsed.users = Array.isArray(parsed.users) ? parsed.users : []
    parsed.orders = Array.isArray(parsed.orders) ? parsed.orders : []
    return parsed
  } catch (err) {
    console.error('Unable to load db.json:', err)
    return { users: [], orders: [], products: defaultProducts }
  }
}

function writeDb(data) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true })
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (err) {
    console.error('Failed to save db.json:', err)
  }
}

const db = readDb()
writeDb(db)

const { users: UserModel, Product: ProductModel, Order: OrderModel } = dbModels

async function initDatabase() {
  try {
    console.log('Attempting to connect to MySQL at', process.env.DB_HOST)
    await Promise.race([
      dbModels.sequelize.authenticate(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Connection timeout after 5s')), 5000))
    ])
    console.log('MySQL connected!')
    
    await dbModels.sequelize.sync({ force: false })
    console.log('MySQL synced')

    // Seed products if not exist
    const productCount = await ProductModel.count()
    if (productCount === 0) {
      console.log('Seeding default products...')
      const productsToInsert = defaultProducts.map(product => ({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        categorySlug: product.categorySlug,
        colors: JSON.stringify(product.colors),
        images: JSON.stringify(product.images),
        stock: product.stock
      }))
      await ProductModel.bulkCreate(productsToInsert)
      console.log('Default products seeded')
    }
  } catch (error) {
    console.error('Unable to initialize MySQL / Sequelize:', error.message)
    console.error('Make sure MySQL is running on', process.env.DB_HOST, 'with credentials:', {
      user: process.env.DB_USER,
      database: process.env.DB_NAME
    })
  }
}

initDatabase()

async function runTransaction(callback) {
  const transaction = await dbModels.sequelize.transaction()
  try {
    const result = await callback(transaction)
    await transaction.commit()
    return result
  } catch (error) {
    await transaction.rollback()
    throw error
  }
}

function hashValue(value) {
  return crypto.createHash('sha256').update(String(value).trim().toLowerCase()).digest('hex')
}

function createToken(user) {
  return jwt.sign({ userId: user.userId, username: user.username, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
}

function sanitizeUser(user) {
  if (!user) return null
  return { userId: user.userId, username: user.username, email: user.email, address: user.address || '', cell: user.cell || '' }
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' })
  }
  const token = authHeader.slice(7)
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

function getCartKey(req) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) return 'guest'
  return authHeader.slice(7)
}

const carts = new Map()

function getCart(req) {
  const key = getCartKey(req)
  if (!carts.has(key)) carts.set(key, [])
  return carts.get(key)
}

function normalizeProduct(product) {
  if (!product) return null
  const { id, name, description, price, category, categorySlug, colors, images, stock } = product
  return { id, name, description, price, category, categorySlug, colors, images, stock }
}

async function buildCartItems(cart) {
  const items = []
  for (const item of cart) {
    const product = await ProductModel.findOne({ where: { id: Number(item.id) } })
    if (!product) continue
    items.push({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      categorySlug: product.categorySlug,
      colors: JSON.parse(product.colors || '[]'),
      images: JSON.parse(product.images || '{}'),
      stock: product.stock,
      qty: item.qty,
      color: item.color
    })
  }
  return items
}

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

// Middleware to log API calls
app.use('/api/*', (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} called`)
  next()
})

app.get('/api/products', validate({ query: productQuerySchema }), async (req, res) => {
  const category = String(req.query.category || '').trim().toLowerCase()
  let where = {}
  if (category) {
    where = {
      [dbModels.Sequelize.Op.or]: [
        { categorySlug: category },
        dbModels.sequelize.where(
          dbModels.sequelize.fn('LOWER', dbModels.sequelize.col('category')),
          { [dbModels.Sequelize.Op.like]: `%${category.replace(/-/g, ' ')}%` }
        )
      ]
    }
  }
  const products = await ProductModel.findAll({ where })
  const normalized = products.map(product => ({
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category,
    categorySlug: product.categorySlug,
    colors: JSON.parse(product.colors || '[]'),
    images: JSON.parse(product.images || '{}'),
    stock: product.stock
  }))
  console.log("🚀 ~ product:", normalized)
  res.json(normalized)
})

app.get('/api/products/:id', validate({ params: idParamSchema }), async (req, res) => {
  const id = Number(req.params.id)
  const product = await ProductModel.findOne({ where: { id } })
  if (!product) return res.status(404).json({ message: 'Product not found' })
  const normalized = {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category,
    categorySlug: product.categorySlug,
    colors: JSON.parse(product.colors || '[]'),
    images: JSON.parse(product.images || '{}'),
    stock: product.stock
  }
  console.log("🚀 ~ product:", normalized)
  res.json(normalized)
})

app.get('/api/cart', async (req, res) => {
  const cartItems = await buildCartItems(getCart(req))
  res.json(cartItems)
})

app.post('/api/cart', validate(cartCreateSchema), async (req, res) => {
  const { id, qty, color } = req.body
  console.log("🚀 ~ id, qty, color:", id, qty, color)
  const productId = Number(id)
  const quantity = Number(qty)
  const product = await ProductModel.findOne({ where: { id: productId } })
  if (!product) return res.status(404).json({ message: 'Product not found' })

  // Check color-specific stock
  const colors = JSON.parse(product.colors || '[]')
  const colorIndex = colors.indexOf(color)
  if (colorIndex === -1) return res.status(400).json({ message: `Color ${color} not available` })
  
  const stock = product.stock
  let availableStock = null
  if (Array.isArray(stock) && stock[colorIndex] !== undefined) {
    availableStock = stock[colorIndex]
  }
  
  if (availableStock !== null && availableStock < quantity) {
    return res.status(400).json({ message: `Only ${availableStock} item${availableStock === 1 ? '' : 's'} left in ${color} stock` })
  }

  const cart = getCart(req)
  const existing = cart.find(item => Number(item.id) === productId && item.color === color)
  const desiredQty = existing ? existing.qty + quantity : quantity
  
  if (availableStock !== null && availableStock < desiredQty) {
    return res.status(400).json({ message: `Only ${availableStock} item${availableStock === 1 ? '' : 's'} left in ${color} stock for this product` })
  }
  
  if (existing) existing.qty = desiredQty
  else cart.push({ id: productId, qty: quantity, color })
  res.json(await buildCartItems(cart))
})

app.put('/api/cart/:id', validate(cartUpdateSchema), async (req, res) => {
  const productId = Number(req.params.id)
  const { qty, color } = req.body
  const quantity = Number(qty)
  const product = await ProductModel.findOne({ where: { id: productId } })
  if (!product) return res.status(404).json({ message: 'Product not found' })

  // Check color-specific stock
  if (color) {
    const colors = JSON.parse(product.colors || '[]')
    const colorIndex = colors.indexOf(color)
    if (colorIndex === -1) return res.status(400).json({ message: `Color ${color} not available` })
    
    const stock = product.stock
    let availableStock = null
    if (Array.isArray(stock) && stock[colorIndex] !== undefined) {
      availableStock = stock[colorIndex]
    }
    
    if (availableStock !== null && availableStock < quantity) {
      return res.status(400).json({ message: `Only ${availableStock} item${availableStock === 1 ? '' : 's'} left in ${color} stock` })
    }
  }

  const cart = getCart(req)
  const existing = color !== undefined ? cart.find(item => Number(item.id) === productId && item.color === color) : cart.find(item => Number(item.id) === productId)
  if (!existing) return res.status(404).json({ message: 'Cart item not found' })
  existing.qty = quantity
  if (color !== undefined) existing.color = color
  res.json(await buildCartItems(cart))
})

app.delete('/api/cart/:id', validate({ params: idParamSchema }), async (req, res) => {
  const productId = Number(req.params.id)
  const cart = getCart(req)
  const nextCart = cart.filter(item => Number(item.id) !== productId)
  carts.set(getCartKey(req), nextCart)
  res.json(await buildCartItems(nextCart))
})

app.post('/api/cart/clear', (req, res) => {
  carts.set(getCartKey(req), [])
  res.json({ success: true })
})

app.post('/api/auth/signup', validate(authSignupSchema), async (req, res) => {
  const { username, email, password, cell } = req.body || {}
  console.log("🚀 ~ username, email, password, cell:", username, email, password, cell)
  const normalizedEmail = String(email).trim().toLowerCase()
  const hashedEmail = hashValue(normalizedEmail)
  const existingUser = await UserModel.findOne({ where: { hashedEmail } })
  console.log("🚀 ~ existingUser:", existingUser)
  if (existingUser) {
    return res.status(400).json({ message: 'Email already exists' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await runTransaction(async (transaction) => {
    return await UserModel.create({
      username: String(username).trim(),
      email: normalizedEmail,
      hashedEmail,
      password: passwordHash,
      address: '',
      cell: String(cell).trim()
    }, { transaction })
  })

  const token = createToken(user)
  res.json({ user: sanitizeUser(user), token })
})

app.post('/api/auth/login', validate(authLoginSchema), async (req, res) => {
  const { email, password } = req.body || {}
  const normalizedEmail = String(email).trim().toLowerCase()
  const hashedEmail = hashValue(normalizedEmail)
  const user = await UserModel.findOne({ where: { hashedEmail } })
  if (!user) return res.status(400).json({ message: 'Invalid credentials' })
  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(400).json({ message: 'Invalid credentials' })
  const token = createToken(user)
  res.json({ user: sanitizeUser(user), token })
})

app.put('/api/auth/me', authMiddleware, validate(authUpdateSchema), async (req, res) => {
  const { username, email, address, cell } = req.body || {}
  const user = await UserModel.findOne({ where: { userId: Number(req.user.userId) } })
  if (!user) return res.status(404).json({ message: 'User not found' })

  const normalizedEmail = String(email).trim().toLowerCase()
  const hashedEmail = hashValue(normalizedEmail)
  const existingUser = await UserModel.findOne({ where: { hashedEmail } })
  if (existingUser && Number(existingUser.userId) !== Number(user.userId)) {
    return res.status(400).json({ message: 'Email already taken' })
  }

  user.username = String(username).trim()
  user.email = normalizedEmail
  user.hashedEmail = hashedEmail
  user.address = String(address).trim()
  user.cell = String(cell).trim()
  await user.save()

  const token = createToken(user)
  res.json({ user: sanitizeUser(user), token })
})

app.put('/api/auth/address', authMiddleware, validate(authAddressUpdateSchema), async (req, res) => {
  const { username, address, cell } = req.body || {}
  const user = await UserModel.findOne({ where: { userId: Number(req.user.userId) } })
  if (!user) return res.status(404).json({ message: 'User not found' })

  user.username = String(username).trim()
  user.address = String(address).trim()
  user.cell = String(cell).trim()
  await user.save()

  const token = createToken(user)
  res.json({ user: sanitizeUser(user), token })
})

app.get('/api/orders', authMiddleware, async (req, res) => {
  const userId = Number(req.user.userId)
  const orders = await OrderModel.findAll({
    where: { userId },
    order: [['created_at', 'DESC']]
  })
  res.json(orders.map(order => ({
    orderId: order.orderId,
    total: Number(order.total),
    status: order.status,
    created_at: order.created_at,
    orderDetails: JSON.parse(order.cartJson || '[]')
  })))
})

app.post('/api/orders', authMiddleware, validate(orderCreateSchema), async (req, res) => {
  //  try {
  //   const userId = Number(req.user.userId)
  //   const user = await UserModel.findOne({ where: { userId } })
  //   if (!user) return res.status(404).json({ message: 'User not found' })

  //   const cart = getCart(req)
  //   if (cart.length === 0) return res.status(400).json({ message: 'Cart is empty' })

  //   // Validate stock for all items
  //   for (const item of cart) {
  //     const product = await ProductModel.findOne({ where: { id: Number(item.id) } })
  //     if (!product) return res.status(404).json({ message: `Product ${item.id} not found` })
      
  //     const colors = JSON.parse(product.colors || '[]')
  //     const colorIndex = colors.indexOf(item.color)
  //     if (colorIndex === -1) return res.status(400).json({ message: `Color ${item.color} not available` })
      
  //     const stock = product.stock
  //     if (Array.isArray(stock) && stock[colorIndex] !== undefined) {
  //       if (stock[colorIndex] < item.qty) {
  //         return res.status(400).json({ message: `Not enough stock for ${product.name} in ${item.color}` })
  //       }
  //     }
  //   }

  //   // Reduce stock and build order
  //   let total = 0
  //   const cartDetails = []
    
  //   await runTransaction(async (transaction) => {
  //     for (const item of cart) {
  //       const product = await ProductModel.findOne({ where: { id: Number(item.id) } }, { transaction })
  //       const colors = JSON.parse(product.colors || '[]')
  //       const colorIndex = colors.indexOf(item.color)
        
  //       // Reduce stock
  //       const stock = JSON.parse(JSON.stringify(product.stock))
  //       if (Array.isArray(stock) && stock[colorIndex] !== undefined) {
  //         stock[colorIndex] -= item.qty
  //         product.stock = stock
  //         await product.save({ transaction })
  //       }
        
  //       total += product.price * item.qty
  //       cartDetails.push({
  //         id: product.id,
  //         name: product.name,
  //         color: item.color,
  //         qty: item.qty,
  //         price: product.price
  //       })
  //     }

  //     // Create order
  //     const order = await OrderModel.create({
  //       userId,
  //       total: Number(total.toFixed(2)),
  //       cartJson: JSON.stringify(cartDetails),
  //       status: 'pending',
  //       shippingName: user.username || '',
  //       shippingEmail: user.email || '',
  //       shippingAddress: user.address || '',
  //       shippingPhone: user.cell || ''
  //     }, { transaction })

  //     // Clear cart
  //     carts.set(getCartKey(req), [])
      
  //     res.json({ success: true, orderId: order.orderId, url: `${CLIENT_URL}/success` })
  //   })
  // } catch (error) {
  //   console.error('Checkout error:', error)
  //   res.status(500).json({ message: 'Checkout failed', error: error.message })
  // }
})

app.post('/api/create-checkout-session', authMiddleware, async (req, res) => {
  try {
    const userId = Number(req.user.userId)
    const user = await UserModel.findOne({ where: { userId } })
    if (!user) return res.status(404).json({ message: 'User not found' })

    const cart = getCart(req)
    if (cart.length === 0) return res.status(400).json({ message: 'Cart is empty' })

    // Validate stock for all items
    for (const item of cart) {
      const product = await ProductModel.findOne({ where: { id: Number(item.id) } })
      if (!product) return res.status(404).json({ message: `Product ${item.id} not found` })
      
      const colors = JSON.parse(product.colors || '[]')
      const colorIndex = colors.indexOf(item.color)
      if (colorIndex === -1) return res.status(400).json({ message: `Color ${item.color} not available` })
      
      const stock = product.stock
      if (Array.isArray(stock) && stock[colorIndex] !== undefined) {
        if (stock[colorIndex] < item.qty) {
          return res.status(400).json({ message: `Not enough stock for ${product.name} in ${item.color}` })
        }
      }
    }

    // Reduce stock and build order
    let total = 0
    const cartDetails = []
    
    await runTransaction(async (transaction) => {
      for (const item of cart) {
        const product = await ProductModel.findOne({ where: { id: Number(item.id) } }, { transaction })
        const colors = JSON.parse(product.colors || '[]')
        const colorIndex = colors.indexOf(item.color)
        
        // Reduce stock
        const stock = JSON.parse(JSON.stringify(product.stock))
        if (Array.isArray(stock) && stock[colorIndex] !== undefined) {
          stock[colorIndex] -= item.qty
          product.stock = stock
          await product.save({ transaction })
        }
        
        total += product.price * item.qty
        cartDetails.push({
          id: product.id,
          name: product.name,
          color: item.color,
          qty: item.qty,
          price: product.price
        })
      }

      // Create order
      const order = await OrderModel.create({
        userId,
        total: Number(total.toFixed(2)),
        cartJson: JSON.stringify(cartDetails),
        status: 'pending',
        shippingName: user.username || '',
        shippingEmail: user.email || '',
        shippingAddress: user.address || '',
        shippingPhone: user.cell || ''
      }, { transaction })

      // Clear cart
      carts.set(getCartKey(req), [])
      
      res.json({ success: true, orderId: order.orderId, url: `${CLIENT_URL}/success` })
    })
  } catch (error) {
    console.error('Checkout error:', error)
    res.status(500).json({ message: 'Checkout failed', error: error.message })
  }
})

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  const user = await UserModel.findOne({ where: { userId: Number(req.user.userId) } })
  if (!user) return res.status(404).json({ message: 'User not found' })
  res.json({ user: sanitizeUser(user), token: createToken(user) })
})

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
