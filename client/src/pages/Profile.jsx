import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useUser } from '../UserContext'

// MUI
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

export default function Profile(){
  const { user, login, logout } = useUser()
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
      login(res.data)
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
          <Button variant="outlined" onClick={()=>{ setName(user.username); setEmail(user.email); }}>Reset</Button>
          <Button color="error" onClick={handleLogout}>Logout</Button>
        </Box>

        {saved && <Typography sx={{mt:2,color:'success.main'}}>Saved.</Typography>}
      </Box>
      {orders.length > 0 && (
        <Box sx={{maxWidth:640,margin:'32px auto',p:3,background:'#fff',border:'1px solid #eee',borderRadius:2,mt:4}}>
          <Typography variant="h6" sx={{mb:2}}>Order history</Typography>
          {orders.map(o => (
            <Typography key={o.orderId} sx={{mb:1}}>
              {new Date(o.created_at).toLocaleString()} — Rs {o.total.toFixed(2)} ({o.status})
            </Typography>
          ))}
        </Box>
      )}
    </main>
  )
}
