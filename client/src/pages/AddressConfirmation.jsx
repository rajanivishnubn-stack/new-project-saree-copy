import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../CartContext'
import { useUser } from '../UserContext'

// MUI
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
  CircularProgress,
  Container,
  Grid,
  Divider,
  Card,
  CardContent,
  Stack
} from '@mui/material'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import EditIcon from '@mui/icons-material/Edit'

export default function AddressConfirmation() {
  const { cart } = useCart()
  const { user, token, login } = useUser()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    shippingName: '',
    shippingAddress: '',
    shippingPhone: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    // Pre-fill form with user data
    setFormData({
      shippingName: user.username || '',
      shippingAddress: user.address || '',
      shippingPhone: user.cell || ''
    })
  }, [user, navigate])

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/products')
    }
  }, [cart, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!formData.shippingName.trim()) return 'Name is required'
    if (!formData.shippingAddress.trim()) return 'Address is required'
    if (!formData.shippingPhone.trim()) return 'Phone number is required'
    if (!/^\d{10}$/.test(formData.shippingPhone.replace(/\D/g, ''))) return 'Valid phone number required'
    return null
  }

  const handleConfirmAndCheckout = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    try {
      // Update user shipping details
      const updateRes = await axios.put('/api/auth/address', {
        username: formData.shippingName,
        address: formData.shippingAddress,
        cell: formData.shippingPhone
      })
      
      // Update context with new user data
      if (updateRes.data) {
        const userData = updateRes.data.user || updateRes.data
        login(userData, token)
      }

      // Proceed to checkout
      const res = await axios.post('/api/create-checkout-session', {})
      if (res.data?.success) {

        setSuccess('Address confirmed! Redirecting to payment...')
        setTimeout(() => {
          navigate('/success')
        }, 1500)
      }
    } catch (err) {
      console.error(err)
      setError(err?.response?.data?.message || 'Unable to process checkout')
    } finally {
      setSubmitting(false)
    }
  }

  const total = cart?.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0)

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <LocalShippingIcon sx={{ fontSize: 32, color: 'primary.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            Shipping Address
          </Typography>
        </Box>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Confirm your shipping details to proceed with checkout
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Address Form */}
        <Grid item xs={12} md={8}>
          <Card sx={{ boxShadow: 2 }}>
            <CardContent sx={{ p: 4 }}>
              <form onSubmit={handleConfirmAndCheckout}>
                            <Stack>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      name="shippingName"
                      value={formData.shippingName}
                      onChange={handleChange}
                      variant="outlined"
                      required
                      placeholder="Enter your full name"
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Shipping Address"
                      name="shippingAddress"
                      value={formData.shippingAddress}
                      onChange={handleChange}
                      variant="outlined"
                      multiline
                      rows={4}
                      required
                      placeholder="Enter your complete shipping address including street, city, state, and postal code"
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      name="shippingPhone"
                      value={formData.shippingPhone}
                      onChange={handleChange}
                      variant="outlined"
                      required
                      placeholder="Enter your 10-digit phone number"
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    onClick={() => navigate('/cart')}
                    disabled={submitting}
                  >
                    Back to Cart
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={submitting}
                    sx={{ minWidth: 200 }}
                      startIcon={submitting ? <CircularProgress size={20} /> : <EditIcon />}
                    >
                      {submitting ? 'Processing...' : 'Confirm & Checkout'}
                    </Button>
                  </Box>
                </Stack>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <Card sx={{ boxShadow: 2, position: 'sticky', top: 20 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Order Summary
              </Typography>

              <Box sx={{ mb: 3, maxHeight: 300, overflowY: 'auto' }}>
                {cart.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      mb: 1.5,
                      pb: 1.5,
                      borderBottom: '1px solid #eee',
                      '&:last-child': { borderBottom: 'none' }
                    }}
                  >
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.color} • Qty: {item.qty}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Rs {(item.price * item.qty).toFixed(2)}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary">Subtotal</Typography>
                <Typography>Rs {total.toFixed(2)}</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary">Shipping</Typography>
                <Typography>Free</Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Total
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  Rs {total.toFixed(2)}
                </Typography>
              </Box>

              <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                  📦 Delivery Information
                </Typography>
                <Typography variant="caption" sx={{ color: '#555', lineHeight: 1.6 }}>
                  Your order will be carefully packaged and delivered to your entered address. You will receive a confirmation email shortly.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}
