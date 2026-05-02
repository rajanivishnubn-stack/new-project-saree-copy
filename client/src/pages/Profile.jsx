import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useUser } from '../UserContext'

// MUI
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'

export default function Profile(){
  const { user, token, login, logout } = useUser()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [cell, setCell] = useState('')
  const [saved, setSaved] = useState(false)
  const [orders, setOrders] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    if (!user) return navigate('/login')
    setName(user?.username || '')
    setEmail(user?.email || '')
    setAddress(user?.address || '')
    setCell(user?.cell || '')
    
    // fetch order history
    axios.get('/api/orders').then(res=>setOrders(Array.isArray(res.data) ? res.data : [])).catch(err=>console.error(err))
  }, [user, navigate])
  const handleSave = async (e) =>{
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedAddress = address.trim()
    const trimmedCell = cell.trim()
    if (!trimmedName || !trimmedEmail || !trimmedAddress || !trimmedCell) {
      alert('All fields are required.')
      return
    }
    try{
      const res = await axios.put('/api/auth/me', { username: trimmedName, email: trimmedEmail, address: trimmedAddress, cell: trimmedCell })
      const userData = res.data.user || res.data
      login(userData, token)
      // Update form fields with saved data
      setName(userData?.username || trimmedName)
      setEmail(userData?.email || trimmedEmail)
      setAddress(userData?.address || trimmedAddress)
      setCell(userData?.cell || trimmedCell)
      setSaved(true)
      setTimeout(()=>setSaved(false), 1400)
    }catch(err){
      console.error('Save error:', err)
    }
  }

  const handleLogout = ()=>{
    logout()
    navigate('/')
  }

  if (!user) return null

  return (
    <main className="wrap">
      <Box sx={{maxWidth:640,margin:'32px auto',p:3,background:'#fff',border:'1px solid #eee',borderRadius:2}} component="form" onSubmit={handleSave}>
        <Typography variant="h6" sx={{mb:2}}>Your profile</Typography>
        <TextField label="Name" value={name} onChange={(e)=>setName(e.target.value)} fullWidth sx={{mb:2}} required />
        <TextField label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} fullWidth sx={{mb:2}} required />
        <TextField label="Address" value={address} onChange={(e)=>setAddress(e.target.value)} fullWidth sx={{mb:2}} required />
        <TextField label="Cell Number" value={cell} onChange={(e)=>setCell(e.target.value)} fullWidth sx={{mb:2}} required />

        <Box sx={{display:'flex',gap:1}}>
          <Button type="submit" variant="contained">Save</Button>
          <Button variant="outlined" onClick={()=>{ setName(user.username); setEmail(user.email); setAddress(user.address); setCell(user.cell); }}>Reset</Button>
          <Button color="error" onClick={handleLogout}>Logout</Button>
        </Box>

        {saved && <Typography sx={{mt:2,color:'success.main'}}>Saved...</Typography>}
      </Box>
      {orders.length > 0 && (
        <Card sx={{maxWidth:640,margin:'32px auto',p:3,background:'#fff',border:'1px solid #eee',borderRadius:2,mt:4}}>
          <CardContent sx={{p:0}}>
            <Box sx={{display:'flex',alignItems:'center',gap:1,mb:2}}>
              <ShoppingBagIcon sx={{color:'primary.main'}} />
              <Typography variant="h6" sx={{fontWeight:600}}>Order History</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{mb:2}}>
              You have {orders.length} order{orders.length !== 1 ? 's' : ''} on record
            </Typography>
            <Button 
              variant="contained" 
              onClick={() => navigate('/orders')}
              fullWidth
            >
              View All Orders
            </Button>
          </CardContent>
        </Card>
      )}
    </main>
  )
}
