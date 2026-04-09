import React from 'react'
import SilkTypes from './SilkTypes'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { Link } from 'react-router-dom'
import banner from '../../assets/silk.webp';

import Typography from '@mui/material/Typography' 

export default function Home(){

  return (
    <main className="wrap">
      <Box sx={{position:'relative',borderRadius:2,overflow:'hidden',mb:4}}>
        <Box component="img" src={banner} alt="Elegant sarees" sx={{width:'100%',height:{xs:220,md:360},objectFit:'cover',display:'block'}} />
        <Box sx={{position:'absolute',left:0,right:0,top:0,bottom:0,background:'linear-gradient(180deg, rgba(0,0,0,0.22), rgba(0,0,0,0.18))'}} />
        <Box sx={{position:'absolute',left:0,right:0,top:0,bottom:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',color:'#fff',textAlign:'center',p:2}}>
          <Typography variant="h3" sx={{fontWeight:700,letterSpacing:1.2}}>Elegant Sarees for Every Occasion</Typography>
          <Typography variant="subtitle1" sx={{mt:1,mb:2,maxWidth:640}}>Discover handcrafted sarees — richly woven, timeless designs and premium silk collections.</Typography>
          <Button component={Link} to="/silk" variant="contained" color="secondary" sx={{px:4}}>Shop Now</Button>
        </Box>
      </Box>

      <Typography variant="h6" className="section-title">SHOP BY CATEGORY</Typography>
      <SilkTypes />
    </main>
  )
}
