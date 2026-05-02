import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useUser } from '../UserContext'

// MUI
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Alert,
  Grid,
  Chip,
  Stack
} from '@mui/material'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function OrdersList() {
  const { user } = useUser()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    const fetchOrders = async () => {
      try {
        setLoading(true)
        setError('')
        const res = await axios.get('/api/orders')
        setOrders(Array.isArray(res.data) ? res.data : [])
      } catch (err) {
        console.error(err)
        setError('Failed to load orders. Please try again.')
        setOrders([])
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [user, navigate])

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
        <Alert severity="error">{error}</Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <ShoppingBagIcon sx={{ fontSize: 32, color: 'primary.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            Order History
          </Typography>
        </Box>
        <Typography color="text.secondary">
          View and manage all your orders in one place
        </Typography>
      </Box>

      {/* Orders */}
      {orders.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center', background: '#f5f5f5' }}>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            No orders yet
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Start shopping to place your first order
          </Typography>
          <Button variant="contained" onClick={() => navigate('/products')}>
            Browse Products
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {orders.map((order) => (
            <Grid item xs={12} key={order.orderId}>
              <Card
                sx={{
                  background: '#fff',
                  border: '1px solid #eee',
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: 3,
                    borderColor: 'primary.main'
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Grid container spacing={2} alignItems="center">
                    {/* Order Info */}
                    <Grid item xs={12} sm={6}>
                      <Stack spacing={1}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          Order #{order.orderId}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(order.created_at).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </Typography>
                        <Chip
                          label={order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                          color={getStatusColor(order.status)}
                          size="small"
                          sx={{ width: 'fit-content' }}
                        />
                      </Stack>
                    </Grid>

                    {/* Total & Button */}
                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            Total
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                            Rs {order.total?.toFixed(2)}
                          </Typography>
                        </Box>
                        <Button
                          variant="outlined"
                          endIcon={<ArrowForwardIcon />}
                          onClick={() => navigate(`/orders/${order.orderId}`)}
                        >
                          View Details
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}
