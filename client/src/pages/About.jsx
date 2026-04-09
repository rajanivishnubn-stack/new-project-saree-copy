import React from 'react'

// MUI
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import YouTubeIcon from '@mui/icons-material/YouTube'

export default function About(){
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Sri Lakshmi Silk Sarees
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Sri Lakshmi Silk Sarees in Motagondanahalli, Bangalore, offers a beautiful collection of traditional silk sarees and ethnic wear, catering to festive, wedding, and everyday needs with quality and trust.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Typography variant="h6" gutterBottom>Our Mission</Typography>
          <Typography paragraph>
            At Sri Lakshmi Silk Sarees, our mission is to celebrate traditional silk craftsmanship by offering a carefully curated collection of Mysore, Kanjivaram, and Raw silk sarees. We prioritize quality fabrics, authentic designs, and transparent pricing so every purchase feels special.
          </Typography>

          <Typography variant="h6" gutterBottom>Our Story</Typography>
          <Typography paragraph>
            Established in Motagondanahalli, Sri Lakshmi Silk Sarees began as a small family-run shop dedicated to sourcing authentic silk sarees. Today we serve customers across Bangalore with attentive service and a commitment to genuine craftsmanship.
          </Typography>

          <Typography variant="h6" gutterBottom>Why choose us?</Typography>
          <ul>
            <li>Curated selection of authentic silk sarees</li>
            <li>Transparent pricing and helpful customer service</li>
            <li>Convenient online shopping and easy cart management</li>
          </ul>

          <Button variant="contained" sx={{ mt: 2 }} href="/silk">Browse Silk Collections</Button>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Typography variant="h6">Contact</Typography>
              <Typography sx={{ mt: 1 }}>Email: <a href="mailto:info@sareeshop.example">info@sareeshop.example</a></Typography>
              <Typography>Phone: <a href="tel:+1234567890">+1 (234) 567-890</a></Typography>

              <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                <IconButton href="#" aria-label="facebook">
                  <FacebookIcon />
                </IconButton>
                <IconButton href="#" aria-label="instagram">
                  <InstagramIcon />
                </IconButton>
                <IconButton href="#" aria-label="youtube">
                  <YouTubeIcon />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>

  )
}
