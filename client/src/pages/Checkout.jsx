import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'
import { useUser } from '../UserContext'

// MUI
import {
  Box,
  Typography,
  Button,
  Paper,
  Container,
  Card,
  CardContent,
  Stack,
  Divider,
  Grid,
  CircularProgress
} from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import PaymentIcon from '@mui/icons-material/Payment'

export default function Checkout() {
  const { cart, loading } = useCart()
  const { user } = useUser()
  const navigate = useNavigate()
  const [processingSteps] = React.useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  useEffect(() => {
    if (!loading && cart.length === 0) {
      navigate('/products')
    }
  }, [cart, loading, navigate])

  const handleProceedToAddress = () => {
    navigate('/address-confirmation')
  }

  const total = cart?.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0)

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Container>
    )
  }

  if (cart.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <ShoppingCartIcon sx={{ fontSize: 80, color: 'action.disabled', mb: 2 }} />
        <Typography variant="h5" sx={{ mb: 2 }}>Your cart is empty</Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          Continue Shopping
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Checkout
        </Typography>
        <Typography color="text.secondary">
          Review your order and proceed to payment
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Cart Items */}
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3, boxShadow: 2 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <ShoppingCartIcon sx={{ fontSize: 28, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Order Items
                </Typography>
              </Box>

              <Divider sx={{ mb: 2 }} />

              <Stack spacing={2}>
                {cart.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      p: 2,
                      bgcolor: '#f9f9f9',
                      borderRadius: 1
                    }}
                  >
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {item.name}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="body2" color="text.secondary">
                          Color: <strong>{item.color}</strong>
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Quantity: <strong>x{item.qty}</strong>
                        </Typography>
                      </Stack>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        Rs {item.price.toFixed(2)} each
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        Rs {(item.price * item.qty).toFixed(2)}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          {/* Checkout Steps */}
          <Card sx={{ boxShadow: 2 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Checkout Process
              </Typography>

              <Stack spacing={2}>
                <Box sx={{ display: 'flex', gap: 2, p: 2, bgcolor: '#e3f2fd', borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 50 }}>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 14
                    }}>
                      1
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Confirm Address
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Verify or update your shipping address
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 50 }}>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: '#ccc',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 14
                    }}>
                      2
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Secure Payment
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Complete payment with SSL encryption
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 50 }}>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: '#ccc',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 14
                    }}>
                      3
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Order Confirmation
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Receive confirmation and tracking details
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Order Summary Sidebar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ boxShadow: 2, position: 'sticky', top: 20 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Order Summary
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Stack spacing={1.5} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Subtotal</Typography>
                  <Typography sx={{ fontWeight: 500 }}>Rs {total.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Shipping</Typography>
                  <Typography sx={{ fontWeight: 500, color: 'success.main' }}>FREE</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Tax</Typography>
                  <Typography sx={{ fontWeight: 500 }}>Rs 0.00</Typography>
                </Box>
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Total
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  Rs {total.toFixed(2)}
                </Typography>
              </Box>

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleProceedToAddress}
                disabled={processingSteps}
                sx={{ fontWeight: 600 }}
                startIcon={<LocalShippingIcon />}
              >
                Proceed to Address
              </Button>

              <Button
                variant="outlined"
                fullWidth
                size="medium"
                onClick={() => navigate('/')}
                sx={{ mt: 1 }}
              >
                Continue Shopping
              </Button>

              <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                <Typography variant="caption" sx={{ color: '#555', display: 'block', mb: 1 }}>
                  ✓ Secure & encrypted payment
                </Typography>
                <Typography variant="caption" sx={{ color: '#555', display: 'block', mb: 1 }}>
                  ✓ Free shipping on all orders
                </Typography>
                <Typography variant="caption" sx={{ color: '#555', display: 'block' }}>
                  ✓ 30-day return policy
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}
