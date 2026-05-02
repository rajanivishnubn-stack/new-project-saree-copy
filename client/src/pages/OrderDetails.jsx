import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useUser } from '../UserContext'

// MUI
import {
  Container,
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  CircularProgress,
  Alert,
  Grid,
  Chip,
  Stack,
  Divider
} from '@mui/material'
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'

export default function OrderDetails() {
  const { orderId } = useParams()
  const { user } = useUser()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [products, setProducts] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    const fetchOrderDetails = async () => {
      try {
        setLoading(true)
        setError('')
        
        // Fetch all orders and find the matching one
        const ordersRes = await axios.get('/api/orders')
        const orders = Array.isArray(ordersRes.data) ? ordersRes.data : []
        const matchedOrder = orders.find(o => o.orderId === parseInt(orderId))
        
        if (!matchedOrder) {
          setError('Order not found')
          return
        }

        setOrder(matchedOrder)

        // Parse cart items
        let cartItems = []
        try {
          if (matchedOrder.orderDetails && Array.isArray(matchedOrder.orderDetails)) {
            cartItems = matchedOrder.orderDetails
          }
        } catch (parseErr) {
          console.error('Failed to parse order details:', parseErr)
          cartItems = []
        }
        
        // Fetch product details for each item
        const productMap = {}
        for (const item of cartItems) {
          try {
            const res = await axios.get(`/api/products/${item.id}`)
            productMap[item.id] = res.data
          } catch (err) {
            console.error(`Failed to fetch product ${item.id}`)
          }
        }
        setProducts(productMap)
      } catch (err) {
        console.error(err)
        setError('Failed to load order details. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchOrderDetails()
  }, [orderId, user, navigate])

  const getStatusColor = (status) => {
    const statusMap = {
      'pending': 'warning',
      'processing': 'info',
      'shipped': 'primary',
      'delivered': 'success',
      'cancelled': 'error'
    }
    return statusMap[status?.toLowerCase()] || 'default'
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Button
            startIcon={<KeyboardBackspaceIcon />}
            onClick={() => navigate('/orders')}
            sx={{ mb: 2 }}
          >
            Back to Orders
          </Button>
        </Box>
        <Alert severity="error">{error}</Alert>
      </Container>
    )
  }

  if (!order) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">Order not found</Alert>
      </Container>
    )
  }

  const cartItems = order.orderDetails || []
console.log(user,"user")
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Back Button */}
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<KeyboardBackspaceIcon />}
          onClick={() => navigate('/orders')}
        >
          Back to Orders
        </Button>
      </Box>

      {/* Order Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <ReceiptLongIcon sx={{ fontSize: 32, color: 'primary.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            Order #{order.orderId}
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <Chip
            label={order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
            color={getStatusColor(order.status)}
            size="small"
          />
          <Typography variant="body2" color="text.secondary">
            {new Date(order.created_at).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </Typography>
        </Stack>
      </Box>

      <Grid container spacing={3}>
        {/* Products Section */}
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Order Items
              </Typography>
              <Stack spacing={2}>
                {cartItems.map((item, idx) => {
                  const product = products[item.id]
                  return (
                    <Box key={idx}>
                      <Grid container spacing={2}>
                        {/* Product Image */}
                        <Grid item xs={12} sm={3}>
                          {product?.image ? (
                            <CardMedia
                              component="img"
                              image={product.image}
                              alt={product?.name}
                              sx={{
                                width: '100%',
                                height: 150,
                                objectFit: 'cover',
                                borderRadius: 1
                              }}
                            />
                          ) : product?.images && product?.images[item.color] ? (
                            <img
                              src={`/assets/${product.images[item.color]}.jpeg`}
                              alt={product?.name}
                              style={{
                                width: '100%',
                                height: 150,
                                objectFit: 'cover',
                                borderRadius: 4
                              }}
                            />
                          ) : (
                            <Box
                              sx={{
                                width: '100%',
                                height: 150,
                                background: '#f0f0f0',
                                borderRadius: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              <Typography color="text.secondary">No image</Typography>
                            </Box>
                          )}
                        </Grid>

                        {/* Product Details */}
                        <Grid item xs={12} sm={9}>
                          <Stack spacing={1}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {product?.name || `Product #${item.id}`}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {product?.description}
                            </Typography>
                            <Grid container spacing={2} sx={{ mt: 0.5 }}>
                              <Grid item xs={6}>
                                <Box>
                                  <Typography variant="caption" color="text.secondary">
                                    Color
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                    {item.color || 'N/A'}
                                  </Typography>
                                </Box>
                              </Grid>
                              <Grid item xs={6}>
                                <Box>
                                  <Typography variant="caption" color="text.secondary">
                                    Quantity
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                    {item.qty}
                                  </Typography>
                                </Box>
                              </Grid>
                            </Grid>
                            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, mt: 1 }}>
                              Rs {((product?.price || item.price) * item.qty).toFixed(2)}
                            </Typography>
                          </Stack>
                        </Grid>
                      </Grid>
                      {idx < cartItems.length - 1 && <Divider sx={{ my: 2 }} />}
                    </Box>
                  )
                })}
              </Stack>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <LocalShippingIcon sx={{ color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Shipping Address
                </Typography>
              </Box>
              <Stack spacing={1}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Name
                  </Typography>
                  <Typography variant="body2">
                    {user?.username || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Email
                  </Typography>
                  <Typography variant="body2">
                    {user?.email || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Phone
                  </Typography>
                  <Typography variant="body2">
                    {user?.cell || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Address
                  </Typography>
                  <Typography variant="body2">
                    {user?.address || 'N/A'}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Order Summary Sidebar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ background: '#f9f9f9' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Order Summary
              </Typography>
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Subtotal</Typography>
                  <Typography variant="body2">
                    Rs {order.total?.toFixed(2)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Shipping</Typography>
                  <Typography variant="body2">Free</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Tax</Typography>
                  <Typography variant="body2">Included</Typography>
                </Box>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Total
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600 }}>
                    Rs {order.total?.toFixed(2)}
                  </Typography>
                </Box>
                <Divider sx={{ my: 1 }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                    Status
                  </Typography>
                  <Chip
                    label={order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                    color={getStatusColor(order.status)}
                    fullWidth
                  />
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Actions */}
          <Box sx={{ mt: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/')}
              sx={{ mb: 1 }}
            >
              Continue Shopping
            </Button>
            <Button
              variant="contained"
              fullWidth
              onClick={() => window.print()}
            >
              Print Invoice
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}
