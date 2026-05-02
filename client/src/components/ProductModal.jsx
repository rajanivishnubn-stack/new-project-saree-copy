import React, { useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import CloseIcon from '@mui/icons-material/Close'
import ZoomInIcon from '@mui/icons-material/ZoomInOutlined'
import ZoomOutIcon from '@mui/icons-material/ZoomOutOutlined'

export default function ProductModal({ open, onClose, product, onAdd }){
  const [zoom, setZoom] = useState(1)
  const [qty, setQty] = useState(1)
  const [selectedColor, setSelectedColor] = useState(product.colors && product.colors.length > 0 ? product.colors[0] : null)

  if (!product) return null

  const colorIndex = product.colors ? product.colors.indexOf(selectedColor) : -1
  const stock = colorIndex >= 0 && product.stock && Array.isArray(product.stock) && product.stock[colorIndex] !== undefined ? product.stock[colorIndex] : null
  const currentImage = selectedColor && product.images ? product.images[selectedColor] : product.image || 'default'

  const handleAdd = async ()=>{
    if (onAdd){
      const result = await onAdd(product.id, Number(qty), selectedColor)
      if (!result || result.success) onClose()
    } else {
      onClose()
    }
  }

  const zoomIn = ()=> setZoom(z=>Math.min(3, +(z+0.25).toFixed(2)))
  const zoomOut = ()=> setZoom(z=>Math.max(1, +(z-0.25).toFixed(2)))

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <Typography variant="h6">{product.name}</Typography>
        <Box>
          <IconButton onClick={zoomOut} aria-label="zoom out"><ZoomOutIcon /></IconButton>
          <IconButton onClick={zoomIn} aria-label="zoom in"><ZoomInIcon /></IconButton>
          <IconButton onClick={onClose} aria-label="close"><CloseIcon /></IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{display:'flex',gap:2,flexDirection:{xs:'column',md:'row'}}}>
        <Box sx={{flex:'0 0 420px',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
          <Box component="img" src={`../assets/${currentImage}.jpeg`} alt={product.name} sx={{maxWidth:'100%',maxHeight:520,transform:`scale(${zoom})`,transition:'transform 180ms ease'}} />
        </Box>

        <Box sx={{flex:1}}>
          <Typography variant="subtitle1" color="text.secondary">Category: {product.category}</Typography>
          <Typography variant="h6" sx={{my:2}}>Rs {product.price.toFixed(2)}</Typography>
          <Typography variant="body2" sx={{mb:2}}>Beautiful handcrafted {product.category} saree — elegant, comfortable, and perfect for special occasions.</Typography>

          {product.colors && product.colors.length > 0 && (
            <Box sx={{mb:2}}>
              <Typography variant="subtitle2" sx={{mb:1}}>Select Color:</Typography>
              <Box sx={{display:'flex', gap:1.5, flexWrap:'wrap', alignItems: 'center'}}>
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
            </Box>
          )}

          <Stack direction="row" spacing={2} alignItems="center">
            <TextField
              type="number"
              label="Quantity"
              value={qty}
              onChange={e=>setQty(Math.max(1,Number(e.target.value||1)))}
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
          </Stack>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
