import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import ProductModal from './ProductModal'
import Box from '@mui/material/Box'

export default function Product({ product, onAdd, recent }){
  const [open, setOpen] = useState(false)
  const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : null
  const [selectedColor, setSelectedColor] = useState(defaultColor)
  const defaultImage = defaultColor && product.images ? product.images[defaultColor] : product.image || 'default'
  const colorIndex = product.colors ? product.colors.indexOf(selectedColor) : -1
  const stock = colorIndex >= 0 && product.stock && Array.isArray(product.stock) && product.stock[colorIndex] !== undefined ? product.stock[colorIndex] : null
  return (
    <>
      <Card sx={{height:'100%',display:'flex',flexDirection:'column'}}>
        <CardMedia
          component="img"
          image={`../assets/${product.images[selectedColor] || defaultImage}.jpeg`}
          alt={product.name}
          sx={{height:200,objectFit:'cover',cursor:'pointer'}}
          onClick={()=>setOpen(true)}
        />
        <CardContent sx={{flexGrow:1}}>
          <Typography variant="h6">{product.name}</Typography>
          <Typography variant="subtitle1" color="text.secondary">Rs {product.price.toFixed(2)}</Typography>
          {product.colors && product.colors.length > 0 && (
            <Box sx={{mt:1, display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center'}}>
              {product.colors.map(color => {
                const colorMap = {Pink:'#FFC0CB',Red:'#FF0000',Green:'#008000',Blue:'#0000FF',Gold:'#FFD700',Cream:'#FFFDD0',Ivory:'#FFFFF0',White:'#FFFFFF',Navy:'#000080',Yellow:'#FFFF00',Purple:'#800080',Orange:'#FFA500'}
                const hexColor = colorMap[color] || '#CCCCCC'
                return (
                  <Box
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: hexColor,
                      border: selectedColor === color ? '3px solid #333' : '2px solid #ccc',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      '&:hover': {border: '2px solid #333'},
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      title: color
                    }}
                    title={color}
                  />
                )
              })}
            </Box>
          )}
          {stock !== null ? (
            stock <= 0 ? (
              <Typography variant="body2" color="error" sx={{mt:1}}>Out of stock</Typography>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{mt:1}}>{stock} in stock</Typography>
            )
          ) : null}
        </CardContent>
        <CardActions>
          <Button size="small" onClick={()=>setOpen(true)}>Details</Button>
          <Button
            size="small"
            variant="contained"
            onClick={()=>onAdd && onAdd(product.id, 1, selectedColor)}
            disabled={stock !== null && stock <= 0}
          >
            {stock !== null && stock <= 0 ? 'Out of stock' : recent === product.id ? 'Added ✓' : 'Add to cart'}
          </Button>
        </CardActions>
      </Card>

      <ProductModal open={open} onClose={()=>setOpen(false)} product={product} onAdd={(id,qty,color)=>onAdd && onAdd(id,qty,color)} />
    </>
  )
}
