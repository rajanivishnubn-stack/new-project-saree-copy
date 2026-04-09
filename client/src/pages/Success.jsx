import React from 'react'
import { Link } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Button from '@mui/material/Button'
import { useCart } from '../CartContext'
import axios from 'axios'

export default function Success(){
  const { clearCart } = useCart()
  React.useEffect(()=>{
    // attempt to create a completed order from saved cart
    const pending = localStorage.getItem('pendingOrder')
    if(pending){
      try{
        const items = JSON.parse(pending)
        const total = items.reduce((s,i)=>s + (i.price||0) * (i.qty||1), 0)
        axios.post('/api/orders', { total, cartJson: JSON.stringify(items), status: 'completed' })
          .catch(e=>console.error('order post failed', e))
      }catch(e){console.error('could not parse pending order',e)}
      localStorage.removeItem('pendingOrder')
    }
    clearCart()
  }, [clearCart])
  return (
    <main className="wrap" style={{textAlign:'center',padding:'40px 20px'}}>
      <Paper sx={{p:4,display:'inline-block'}} elevation={2}>
        <Typography variant="h5" sx={{mb:2}}>Thank you for your purchase!</Typography>
        <Typography variant="body1" sx={{mb:2}}>Your payment was successful. We will email you an order confirmation shortly.</Typography>
        <Button component={Link} to="/" variant="contained">Continue shopping</Button>
      </Paper>
    </main>
  )
}
