import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext'
import { useUser } from './UserContext'

// MUI
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import Button from '@mui/material/Button'
import Avatar from '@mui/material/Avatar'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AccountCircle from '@mui/icons-material/AccountCircle'

export default function App() {
  const { cartCount } = useCart()
  const { user, logout } = useUser()
  console.log("🚀 ~ App ~ user:", user)
  const [anchorEl, setAnchorEl] = React.useState(null)
  const open = Boolean(anchorEl)

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)
  const handleLogout = () => { logout(); handleMenuClose() }

  const initials = user ? user.username?.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) : ''

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar sx={{display:'flex',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <Link to="/" style={{textDecoration:'none',color:'inherit',display:'flex',alignItems:'center'}}>
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style={{width:40,height:40,marginRight:12}}>
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0" stopColor="#ff7eb6" />
                  <stop offset="1" stopColor="#ff758c" />
                </linearGradient>
              </defs>
              <circle cx="32" cy="32" r="30" fill="url(#g)" />
              <path d="M20 34c2-6 12-6 14 0 2 6-12 6-14 0z" fill="#fff" />
            </svg>
            <Typography variant="h6" component="span" sx={{fontWeight:700,color:'#d6336c'}}>Sri Lakshmi Silk Sarees</Typography>
          </Link>

          <Button component={Link} to="/" color="inherit">Home</Button>
          <Button component={Link} to="/about" color="inherit">About</Button>
          <Button component={Link} to="/contact" color="inherit">Contact</Button>
          <Button component={Link} to="/silk" color="inherit">Silk Types</Button>
        </div>

        <div>
          <IconButton component={Link} to="/cart" size="large" color="inherit">
            <Badge badgeContent={cartCount} color="primary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {user ? (
            <>
              <IconButton size="large" color="inherit" onClick={handleMenuOpen} sx={{ml:1}}>
                <Avatar sx={{width:32,height:32,fontSize:14}}>{initials}</Avatar>
              </IconButton>
              <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
                <MenuItem onClick={handleMenuClose} component={Link} to="/profile">Profile</MenuItem>
                <MenuItem onClick={handleMenuClose} component={Link} to="/orders">My Orders</MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <IconButton component={Link} to="/login" size="large" color="inherit" sx={{ml:1}}>
              <AccountCircle />
            </IconButton>
          )}
        </div>
      </Toolbar>
    </AppBar>
  )
}
