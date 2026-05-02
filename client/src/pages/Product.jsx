import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../CartContext'

// MUI
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import CircularProgress from '@mui/material/CircularProgress'
import ProductModal from '../components/ProductModal'
import IconButton from '@mui/material/IconButton'
import ZoomInIcon from '@mui/icons-material/ZoomInOutlined'


export default function ProductPage(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  console.log("🚀 ~ ProductPage ~ product:", product)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [selectedColor, setSelectedColor] = useState(null)
  const { addToCart } = useCart()

  useEffect(()=>{
    const load = async ()=>{
      try{
        setLoading(true)
        const res = await axios.get(`/api/products/${id}`)
        setProduct(res.data)
        setSelectedColor(res.data?.colors?.[0] ?? null)
      }catch(err){
        console.error(err)
      }finally{ setLoading(false) }
    }
    load()
  },[id])

  const handleAdd = async ()=>{
    if (!product) return
    const result = await addToCart(product.id, Number(qty), selectedColor)
    if (result.success){
      navigate('/cart')
    } else {
      alert(result.message)
    }
  }

  if (loading) return <Box sx={{display:'flex',justifyContent:'center',mt:6}}><CircularProgress /></Box>
  if (!product) return <Box sx={{textAlign:'center',mt:6}}>Product not found</Box>
  console.log(product)
  const [open, setOpen] = useState(false)
  const colorIndex = product.colors ? product.colors.indexOf(selectedColor) : -1
  const stock = colorIndex >= 0 && product.stock && Array.isArray(product.stock) && product.stock[colorIndex] !== undefined ? product.stock[colorIndex] : null
  return (
    <Box sx={{maxWidth:900,mx:'auto',mt:4,p:2}}>
      <Card sx={{display:'flex',gap:2,flexDirection:{xs:'column',md:'row'}}}>
        <CardMedia component="img" image={product.image} alt={product.name} sx={{width:{md:420},height:420,objectFit:'cover',cursor:'pointer'}} onClick={()=>setOpen(true)} />
        <CardContent sx={{flex:1}}>
          <Typography variant="h5" gutterBottom>{product.name}</Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>Category: {product.category}</Typography>
          <Typography variant="h6" sx={{my:2}}>Rs {product.price.toFixed(2)}</Typography>
          <Typography variant="body1" sx={{mb:2}}>Beautiful handcrafted {product.category} saree — elegant, comfortable, and perfect for special occasions.</Typography>

          {product.colors && product.colors.length > 0 && (
            <Box sx={{display:'flex', gap:1.5, flexWrap:'wrap', mb:2, alignItems: 'center'}}>
              {product.colors.map(color => {
                const colorMap = {Pink:'#FFC0CB',Red:'#FF0000',Green:'#008000',Blue:'#0000FF',Gold:'#FFD700',Cream:'#FFFDD0',Ivory:'#FFFFF0',White:'#FFFFFF',Navy:'#000080',Yellow:'#FFFF00',Purple:'#800080',Orange:'#FFA500'}
                const hexColor = colorMap[color] || '#CCCCCC'
                return (
                  <Box
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: hexColor,
                      border: selectedColor === color ? '3px solid #333' : '2px solid #ccc',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      '&:hover': {border: '2px solid #333'},
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title={color}
                  />
                )
              })}
            </Box>
          )}

          <Box sx={{display:'flex',gap:2,alignItems:'center'}}>
            <TextField
            type="number"
            label="Quantity"
            value={qty}
            onChange={e=>setQty(Math.max(1,Number(e.target.value || 1)))}
            size="small"
            sx={{width:100}}
            inputProps={{ min: 1, max: stock !== null ? stock : undefined }}
          />
          <Button
            variant="contained"
            onClick={handleAdd}
            disabled={stock !== null && (stock <= 0 || qty > stock)}
          >
            {stock === 0 ? 'Out of stock' : 'Add to cart'}
          </Button>
          <IconButton onClick={()=>setOpen(true)} aria-label="zoom" sx={{ml:1}}><ZoomInIcon /></IconButton>
          </Box>
        </CardContent>
      </Card>

      <ProductModal
        open={open}
        onClose={()=>setOpen(false)}
        product={product}
        onAdd={async (id,qty,color)=>{
          const result = await addToCart(id, qty,color)
          if (result.success) {
            setOpen(false)
            navigate('/cart')
          } else {
            alert(result.message)
          }
        }}
      />
    </Box>
  )
}
