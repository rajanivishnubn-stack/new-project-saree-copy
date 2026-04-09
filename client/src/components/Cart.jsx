import React from 'react'
import { useCart } from '../CartContext'

// MUI
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import Avatar from '@mui/material/Avatar'
import ListItemText from '@mui/material/ListItemText'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import RemoveIcon from '@mui/icons-material/RemoveRounded'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import Box from '@mui/material/Box'
import { Link } from 'react-router-dom'

export default function Cart(){
  const { cart, updateQty, remove } = useCart()

  const total = cart?.reduce((s,i)=>s + i.price * i.qty, 0)

  return (
    <main className="wrap">
      <Typography variant="h5" sx={{mb:2}}>Your Cart</Typography>

      {cart.length === 0 ? (
        <Paper sx={{p:3,textAlign:'center'}} elevation={1}>
          <Typography variant="body1" sx={{mb:1}}>Your cart is empty.</Typography>
          <Button component={Link} to="/silk" variant="outlined">Browse Collections</Button>
        </Paper>
      ) : (
        <Box sx={{display:'flex',flexDirection:{xs:'column',md:'row'},gap:2}}>

          <Box sx={{flex:1}}>
            <List disablePadding>
              {cart.map(item=> {
                const currentImage = item.color && item.images ? item.images[item.color] : item.image || 'default'
                return (
                <Paper key={`${item.id}-${item.color || 'default'}`} sx={{p:2,mb:2,borderRadius:2}} elevation={1}>
                  <ListItem sx={{p:0,alignItems:'flex-start'}}>
                    <ListItemAvatar>
                      <Avatar variant="rounded" src={`../assets/${currentImage}.jpeg`} sx={{width:96,height:96, mr:2}} />
                    </ListItemAvatar>

                    <ListItemText
                      primary={<Typography variant="subtitle1" sx={{fontWeight:700}}>{item.name}</Typography>}
                      secondary={
                        <>
                          {item.color && <Typography component="div" variant="body2" sx={{mt:0.5}}>Color: {item.color}</Typography>}
                          <Typography component="div" variant="body2" sx={{mt:0.5}}>Rs {item.price.toFixed(2)}</Typography>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{mt:1}}>
                            <IconButton size="small" onClick={async ()=>{ const result = await updateQty(item.id, item.qty - 1); if (!result.success) alert(result.message)}} disabled={item.qty<=1}><RemoveIcon fontSize="small"/></IconButton>
                            <Typography component="span" sx={{minWidth:36,textAlign:'center',fontWeight:600}}>{item.qty}</Typography>
                            <IconButton size="small" onClick={async ()=>{ const result = await updateQty(item.id, item.qty + 1); if (!result.success) alert(result.message)}}><AddIcon fontSize="small"/></IconButton>
                            <IconButton size="small" color="error" onClick={()=>remove(item.id)} aria-label="remove"><DeleteIcon fontSize="small"/></IconButton>
                          </Stack>
                        </>
                      } />
                  </ListItem>
                </Paper>
                )
              })}
            </List>
          </Box>

          <Box sx={{width:{xs:'100%',md:320}}}>
            <Paper sx={{p:3,position:'sticky',top:24,borderRadius:2}} elevation={2}>
              <Typography variant="subtitle2" color="text.secondary">Order summary</Typography>
              <Typography variant="h6" sx={{mt:1}}>Total: Rs {total.toFixed(2)}</Typography>
              <Button component={Link} to="/checkout" variant="contained" color="primary" fullWidth sx={{mt:2}}>Checkout</Button>
            </Paper>
          </Box>

        </Box>
      )}

    </main>
  )
}
