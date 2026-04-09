import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../CartContext'
import { useUser } from '../UserContext'

// MUI
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Alert from '@mui/material/Alert'

export default function Checkout(){
  const { cart, loading } = useCart()
  const { user } = useUser()
  const navigate = useNavigate()
  const total = cart?.reduce((s,i)=>s + (i.price||0) * (i.qty||1), 0)
  const [error, setError] = React.useState('')

  useEffect(()=>{
    if(!user){
      navigate('/login')
    }
  },[user,navigate])

  const handleCheckout = async () => {
    setError('')
    try{
      // save items locally so we can record an order after returning from Stripe
      localStorage.setItem('pendingOrder', JSON.stringify(cart))
      const res = await axios.post('/api/create-checkout-session', { items: cart })
      if(res.data && res.data.url){
        window.location.href = res.data.url
      }
    }catch(err){
      console.error(err)
      setError(err?.response?.data?.message || 'Unable to start payment')
    }
  }

  return (
    <main className="wrap">
      <Typography variant="h5" sx={{mb:2}}>Checkout</Typography>
      {error && <Alert severity="error" sx={{mb:2}}>{error}</Alert>}
      <Paper sx={{p:3,mb:2}}>
        <Typography>Order total: Rs {total.toFixed(2)}</Typography>
      </Paper>
      <Button variant="contained" disabled={cart.length===0 || loading} onClick={handleCheckout}>Proceed to payment</Button>
    </main>
  )
}
