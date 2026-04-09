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

export default function Login(){
  const { login } = useUser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e)=>{
    e.preventDefault()
    setError('')
    if (!email || !password) return setError('Please enter email and password')

    try{
      const res = await axios.post('/api/auth/login', { email, password })
      const { user, token } = res.data
      login(user, token)
      navigate('/')
    }catch(err){
      const msg = err?.response?.data?.message || 'Login failed'
      setError(msg)
    }
  }

  return (
    <main className="wrap">
      <Box sx={{maxWidth:480,margin:'40px auto',p:3,background:'#fff',border:'1px solid #eee',borderRadius:2}} component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" sx={{mb:2}}>Sign in</Typography>
        {error && <Alert severity="error" sx={{mb:2}}>{error} {error === 'Invalid credentials' && <span> — <Link to="/signup">Sign up</Link></span>}</Alert>}
        <TextField label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} fullWidth sx={{mb:2}} />
        <TextField label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} fullWidth sx={{mb:2}} />
        <Button type="submit" variant="contained">Sign in</Button>
        <Typography sx={{mt:2}}>Don't have an account? <Link to="/signup">Sign up</Link></Typography>
      </Box>
    </main>
  )
}
