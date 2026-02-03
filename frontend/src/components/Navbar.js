'use client'

import { AppBar, Toolbar, IconButton, Typography, Box, TextField } from '@mui/material'
import LogoutIcon from '@mui/icons-material/Logout'
import { useRouter } from 'next/navigation'
import { useAuth } from '../lib/useAuth'   // pastikan path ini benar

export default function Navbar() {
  const router = useRouter()

  // ambil user & logout dari zustand
  const user = useAuth((state) => state.user)
  const logout = useAuth((state) => state.logout)

  const handleLogout = () => {
    // clear user + token + localStorage (sudah di-handle di store)
    logout()
    router.push('/login')
  }

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        bgcolor: 'white',
        color: 'black',
        zIndex: 1000,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Kiri: sapaan user */}
        {/* <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {user && (
            <Typography variant="body2">
              Hi, <strong>{user.username}</strong>
            </Typography>
          )}
        </Box> */}
        <Box
          sx={{
            display: 'flex',
            ml: 32,
            py: 2,
            bgcolor: 'white',
            borderBottom: '',
            minHeight: '100%',
            width: '100%'
          }}
        >

          <TextField
            placeholder='Enter the keyword here ...'
            size='small'
            fullWidth
            sx={{
              maxWidth: 400,
              bgcolor: 'white',
              borderRadius: 3,
            }}
          />
        </Box>

        {/* Kanan: tombol logout */}
        <Box>
          <IconButton
            onClick={handleLogout}
            sx={{
              '&:hover': {
                color: 'red',
              },
            }}
          >
            <LogoutIcon fontSize="small" />
            <Typography
              variant="body2"
              sx={{ ml: 0.5 }}
            >
              Logout
            </Typography>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
