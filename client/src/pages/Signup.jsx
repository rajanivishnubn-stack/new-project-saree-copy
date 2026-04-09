import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useUser } from '../UserContext'

// MUI
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'

export default function Signup(){
  const { login } = useUser()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cell, setCell] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) =>{
    e.preventDefault()
    setError('')
    if (!username || !email || !password || !cell) return setError('Fill all fields')
    try{
      const res = await axios.post('/api/auth/signup', { username, email, password, cell })
      const { user, token } = res.data
      login(user, token)
      navigate('/')
    }catch(err){
      setError(err?.response?.data?.message || 'Signup failed')
    }
  }

  return (
    <main className="wrap">
      <Box sx={{maxWidth:480,margin:'40px auto',p:3,background:'#fff',border:'1px solid #eee',borderRadius:2}} component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" sx={{mb:2}}>Create account</Typography>
        {error && <Alert severity="error" sx={{mb:2}}>{error}</Alert>}
        <TextField label="Name" value={username} onChange={(e)=>setUsername(e.target.value)} fullWidth sx={{mb:2}} required />
        <TextField label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} fullWidth sx={{mb:2}} required />
        <TextField label="Cell Number" type="tel" value={cell} onChange={(e)=>setCell(e.target.value)} fullWidth sx={{mb:2}} required inputProps={{ inputMode: 'tel' }} />
        <TextField label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} fullWidth sx={{mb:2}} required/>
        <Button type="submit" variant="contained">Sign up</Button>
        <Typography sx={{mt:2}}>Already have an account? <Link to="/login">Sign in</Link></Typography>
      </Box>
    </main>
  )
}
