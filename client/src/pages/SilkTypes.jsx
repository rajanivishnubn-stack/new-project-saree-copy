import React from 'react'
import { Link } from 'react-router-dom'

// MUI
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

export default function SilkTypes(){
  const options = [
    { title:'Mysore Silk', desc:'Classic Mysore sarees', slug:'mysore-silk' },
    { title:'Kanjivaram Silk', desc:'Rich Kanjivaram sarees', slug:'kanjivaram-silk' },
    { title:'Raw Silk', desc:'Simple & elegant raw silk', slug:'raw-silk' }
  ]

  return (
    <main className="wrap">
      <Typography variant="h5" sx={{mb:2}}>Silk Types</Typography>

      <Grid container spacing={2}>
        {options.map(opt=> (
          <Grid item xs={12} sm={6} md={4} key={opt.slug}>
            <Card sx={{p:2,display:'flex',flexDirection:'column',justifyContent:'space-between',height:'100%'}}>
              <CardContent>
                <Typography variant="h6">{opt.title}</Typography>
                <Typography variant="body2" color="text.secondary">{opt.desc}</Typography>
              </CardContent>
              <div style={{padding:'8px 16px 16px'}}>
                <Button component={Link} to={`/category/${opt.slug}`} variant="outlined">Explore</Button>
              </div>
            </Card>
          </Grid>
        ))}
      </Grid>
    </main>
  )
}
