import React from 'react'

// MUI
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import YouTubeIcon from '@mui/icons-material/YouTube'
import Box from '@mui/material/Box'

export default function Contact(){
  return (
    <main className="wrap">
      <Typography variant="h4" sx={{mb:2}}>Contact</Typography>

      <Card sx={{p:2,borderRadius:2}}>
        <CardContent>
          <Typography variant="h6" gutterBottom>OUR STORES</Typography>

          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'background.paper', boxShadow: 1, height: '100%' }}>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>Motagondanahalli</Typography>
                <Typography component="address" variant="body2" sx={{ whiteSpace: 'pre-line', fontStyle: 'normal', lineHeight: 1.6 }}>
                  Gangamma Temple Road
                  Motagondanahalli, Magadi
                  Bengaluru, Karnataka 562127
                </Typography>

                <Button size="small" variant="outlined" startIcon={<LocationOnIcon />} href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent('Gangamma Temple Road, Motagondanahalli, Magadi, Bengaluru, Karnataka 562127')} target="_blank" rel="noopener noreferrer" sx={{ mt: 1 }}>
                  View on map
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'background.paper', boxShadow: 1, height: '100%' }}>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>Nelamangala</Typography>
                <Typography component="address" variant="body2" sx={{ whiteSpace: 'pre-line', fontStyle: 'normal', lineHeight: 1.6 }}>
                  Ground Floor, Shiva Krupa Sadana
                  Flat No. 143/41, Binnamangala
                  Nelamangala Town, Bengaluru, Karnataka 562123
                </Typography>

                <Button size="small" variant="outlined" startIcon={<LocationOnIcon />} href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent('Ground Floor, Shiva Krupa Sadana, Flat No. 143/41, Binnamangala, Nelamangala Town, Bengaluru, Karnataka 562123')} target="_blank" rel="noopener noreferrer" sx={{ mt: 1 }}>
                  View on map
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Stack direction={{xs:'column',sm:'row'}} spacing={2}>
            <Box sx={{display:'flex',gap:2,alignItems:'center'}}>
              <IconButton component="a" href="mailto:support@sareeshop.example" color="primary" aria-label="email">
                <EmailIcon />
              </IconButton>
              <Box>
                <Typography variant="caption" color="text.secondary">Email</Typography>
                <Typography variant="body2" sx={{fontWeight:600}}>support@sareeshop.example</Typography>
              </Box>
            </Box>

            <Box sx={{display:'flex',gap:2,alignItems:'center'}}>
              <IconButton component="a" href="tel:+918549013530" color="primary" aria-label="phone">
                <PhoneIcon />
              </IconButton>
              <Box>
                <Typography variant="caption" color="text.secondary">Phone</Typography>
                <Typography variant="body2" sx={{fontWeight:600}}>+91 85490 13530 / +91 94800 68618</Typography>
              </Box>
            </Box>

            <Box sx={{ml:'auto',display:'flex',gap:1,alignItems:'center'}}>
              <IconButton component="a" href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer" color="primary" aria-label="facebook">
                <FacebookIcon />
              </IconButton>
              <IconButton component="a" href="https://instagram.com/yourhandle" target="_blank" rel="noopener noreferrer" color="secondary" aria-label="instagram">
                <InstagramIcon />
              </IconButton>
              <IconButton component="a" href="https://youtube.com/@yourchannel" target="_blank" rel="noopener noreferrer" sx={{color:'#ff0000'}} aria-label="youtube">
                <YouTubeIcon />
              </IconButton>
            </Box>
          </Stack>
        </CardContent>
      </Card>

    </main>
  )
}
