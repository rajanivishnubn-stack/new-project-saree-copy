import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import axios from 'axios'
import App from './App'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import SilkTypes from './pages/SilkTypes'
import Category from './pages/Category'
import ProductPage from './pages/Product'
import CartPage from './components/Cart'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Profile from './pages/Profile'
import Checkout from './pages/Checkout'
import AddressConfirmation from './pages/AddressConfirmation'
import Success from './pages/Success'
import OrdersList from './pages/OrdersList'
import OrderDetails from './pages/OrderDetails'
import { CartProvider } from './CartContext'
import { UserProvider } from './UserContext'
import './styles.css'

// Set axios base URL for API calls
axios.defaults.baseURL = 'http://localhost:5001'

// MUI
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

const theme = createTheme({
  palette: {
    primary: { main: '#d6336c' },
    secondary: { main: '#ff758c' }
  },
  typography: { fontFamily: 'Inter, Arial, sans-serif' }
})

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserProvider>
      <CartProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <BrowserRouter>
            <App />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/silk" element={<SilkTypes />} />
              <Route path="/category/:slug" element={<Category />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/address-confirmation" element={<AddressConfirmation />} />
              <Route path="/success" element={<Success />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/orders" element={<OrdersList />} />
              <Route path="/orders/:orderId" element={<OrderDetails />} />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </CartProvider>
    </UserProvider>
  </React.StrictMode>
)
