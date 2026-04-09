import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../CartContext'

// MUI
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Product from '../components/Product'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox' 

export default function Category(){
  const { slug } = useParams()
  const [products, setProducts] = useState([])
  console.log("🚀 ~ Category ~ products:", products)
  const { addToCart } = useCart()
  const [recent, setRecent] = useState(null)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [appliedMin, setAppliedMin] = useState('')
  const [appliedMax, setAppliedMax] = useState('')
  const [selectedColors, setSelectedColors] = useState([])

  useEffect(()=>{
    axios.get(`/api/products?category=${slug}`).then(res=>setProducts(Array.isArray(res.data) ? res.data : [])).catch(err=>console.error(err))
  },[slug])

  const minNum = parseFloat(minPrice)
  const maxNum = parseFloat(maxPrice)
  const minMaxInvalid = minPrice !== '' && maxPrice !== '' && isFinite(minNum) && isFinite(maxNum) && minNum > maxNum

  const allColors = [...new Set(products.flatMap(p => p.colors))]

  const filteredProducts = products.filter(p=>{
    const min = parseFloat(appliedMin)
    const max = parseFloat(appliedMax)
    if (appliedMin !== '' && isFinite(min) && p.price < min) return false
    if (appliedMax !== '' && isFinite(max) && p.price > max) return false
    if (selectedColors.length > 0 && !selectedColors.some(c => p.colors.includes(c))) return false
    return true
  })

  const handleAdd = async (id, qty = 1, color) => {
    console.log("🚀 ~ handleAdd ~ id, qty, color:", id, qty, color)
    const result = await addToCart(id, qty, color)
    if (result.success){
      setRecent(id)
      setTimeout(()=>setRecent(null),1400)
    } else {
      alert(result.message)
    }
  }

  return (
    <main className="wrap">
      <Typography variant="h5" sx={{mb:2}}>{slug.replace(/-/g,' ')}</Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <Box sx={{p:2, border: '1px solid', borderColor: 'divider', borderRadius:1}}>
            <Typography variant="subtitle1" sx={{mb:1}}>Filter by price</Typography>

            <TextField
              label="Min (Rs)"
              type="number"
              value={minPrice}
              onChange={e=>setMinPrice(e.target.value)}
              size="small"
              fullWidth
              sx={{mb:1}}
            />

            <TextField
              label="Max (Rs)"
              type="number"
              value={maxPrice}
              onChange={e=>setMaxPrice(e.target.value)}
              size="small"
              fullWidth
              sx={{mb:2}}
            />

            {minMaxInvalid && <Typography color="error" variant="body2" sx={{mb:1}}>Min should be less than or equal to Max.</Typography>}

            <Box sx={{display:'flex', gap:1}}>
              <Button variant="contained" size="small" onClick={()=>{ if (!minMaxInvalid){ setAppliedMin(minPrice); setAppliedMax(maxPrice); } }} disabled={minMaxInvalid}>Apply</Button>
              <Button variant="outlined" size="small" onClick={()=>{ setMinPrice(''); setMaxPrice(''); setAppliedMin(''); setAppliedMax(''); }}>Clear</Button>
            </Box>
          </Box>

          <Box sx={{p:2, border: '1px solid', borderColor: 'divider', borderRadius:1, mt:2}}>
            <Typography variant="subtitle1" sx={{mb:1}}>Filter by color</Typography>
            <FormGroup>
              {allColors.map(color => (
                <FormControlLabel
                  key={color}
                  control={
                    <Checkbox
                      checked={selectedColors.includes(color)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedColors([...selectedColors, color])
                        } else {
                          setSelectedColors(selectedColors.filter(c => c !== color))
                        }
                      }}
                    />
                  }
                  label={color}
                />
              ))}
            </FormGroup>
            {selectedColors.length > 0 && (
              <Button variant="outlined" size="small" onClick={() => setSelectedColors([])} sx={{mt:1}}>
                Clear Colors
              </Button>
            )}
          </Box>
        </Grid>

        <Grid item xs={12} md={9}>
          <Grid container spacing={2}>
            {filteredProducts.map(p=> (
              <Grid item xs={12} sm={6} md={4} key={p.id}>
                <Product product={p} onAdd={handleAdd} recent={recent} />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </main>
  )
}
