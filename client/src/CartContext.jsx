import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const CartContext = createContext()

export function useCart(){
  return useContext(CartContext)
}

export function CartProvider({ children }){
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)

  const loadCart = async ()=>{
    setLoading(true)
    try{
      const res = await axios.get('/api/cart')
      console.log("🚀 ~ loadCart ~ res:", res)
      setCart(res.data)
    }catch(e){console.error(e)}
    setLoading(false)
  }

  useEffect(()=>{ loadCart() },[])

  const addToCart = async (id, qty=1, color=null)=>{
    console.log("🚀 ~ addToCart ~ id, qty, color:", id, qty, color)
    try{
      const existing = cart.find(item => item.id === id && item.color === color)
      const desiredQty = (existing?.qty || 0) + qty
      const productRes = await axios.get(`/api/products/${id}`)
      const product = productRes.data
      console.log("🚀 ~ addToCart ~ product:", product)
      if (!product) return { success: false, message: 'Product not found.' }
      const colorIndex = product.colors ? product.colors.indexOf(color) : -1
      const stock = colorIndex >= 0 && product.stock && Array.isArray(product.stock) && product.stock[colorIndex] !== undefined ? product.stock[colorIndex] : 0
      if (stock <= 0) return { success: false, message: 'This product is out of stock.' }
      if (desiredQty > stock) return { success: false, message: `Only ${stock} item${stock === 1 ? '' : 's'} left in stock.` }
      await axios.post('/api/cart', { id, qty, color })
      await loadCart()
      return { success: true }
    }catch(e){
      console.error(e)
      const message = e.response?.data?.message || 'Failed to add to cart.'
      return { success: false, message }
    }
  }

  const updateQty = async (id, qty)=>{
    try{
      const productRes = await axios.get(`/api/products/${id}`)
      const product = productRes.data
      if (!product) return { success: false, message: 'Product not found.' }
      const stock = Number.isFinite(product.stock) ? product.stock : Infinity
      if (stock <= 0) return { success: false, message: 'This product is out of stock.' }
      if (qty > stock) return { success: false, message: `Only ${stock} item${stock === 1 ? '' : 's'} left in stock.` }
      await axios.put(`/api/cart/${id}`, { qty })
      await loadCart()
      return { success: true }
    }catch(e){
      console.error(e)
      const message = e.response?.data?.message || 'Failed to update cart quantity.'
      return { success: false, message }
    }
  }

  const remove = async (id)=>{
    try{
      await axios.delete(`/api/cart/${id}`)
      await loadCart()
      return true
    }catch(e){console.error(e);return false}
  }

  const clearCart = async () => {
    try{
      await axios.post('/api/cart/clear')
      setCart([])
      return true
    }catch(e){console.error(e);return false}
  }

  const value = { cart, loading, loadCart, addToCart, updateQty, remove, clearCart, cartCount: Array.isArray(cart) ? cart.reduce((s,i)=>s+i.qty,0) : 0 }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
