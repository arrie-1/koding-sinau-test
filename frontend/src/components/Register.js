'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import NextLink from 'next/link'
import { useAuth } from '../lib/useAuth' // ⬅️ sesuaikan kalau path-nya beda

import {
  Box,
  Button,
  Link,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Paper,
  Avatar,
} from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import 'animate.css'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000'

export default function RegisterPage() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const login = useAuth((state) => state.login)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError('Password dan Confirm Password tidak sama')
      setLoading(false)
      return
    }

    // try {
    //   login({ username, email })
    //   router.push('/dashboard')
    // } catch (err) {
    //   console.error(err)
    //   setError('Terjadi kesalahan, coba lagi.')
    // } finally {
    //   setLoading(false)
    // }

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Registrasi Gagal')
      }

      setSuccess('Registrasi Berhasil')
      // auto direct
      setTimeout(() => {
        router.push('/login')
      }, 1500)
    } catch (err) {
      console.error(err)
      setError(err.message || 'Terjadi kesalahan saat registrasi')
    } finally {
      setLoading(false)
    }
  }

  const toggleShowPassword = () => {
    setShowPassword((show) => !show)
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        backgroundImage: `url('https://media.istockphoto.com/id/1349881361/id/foto/kasir-ceria-di-sebuah-toko-tersenyum-ke-arah-kamera-dengan-senyum-bergigi.webp?a=1&b=1&s=612x612&w=0&k=20&c=oDBC2k_85z_u6ctwOc7lvMauqLpjOAMaGh83SrCSaPw=')`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: { xs: 'center', md: 'flex-start' },
        p: 2,
        px: { xs: 2, md: 8 },
      }}
    >
      <Paper
        elevation={8}
        sx={{
          maxWidth: 380,
          width: '100%',
          p: 3,
          borderRadius: 3,
          bgcolor: 'rgba(255,255,255,0.95)',
          textAlign: 'center',
          ml: { xs: 0, md: 4 },
        }}
        className="animate__animated animate__pulse"
      >
        <Avatar
          sx={{
            bgcolor: 'primary.main',
            width: 56,
            height: 56,
            margin: '0 auto 16px',
            fontSize: 28,
          }}
        >
          P
        </Avatar>

        <Typography variant="subtitle1" color="primary" fontWeight="bold" mb={2}>
          PadiPos
        </Typography>
        <Typography variant="h5" fontWeight="bold" mb={1}>
          Welcome Back!
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={4}>
          Create your account here!
        </Typography>

        {error && (
          <Typography variant="body2" color="error" mb={2}>
            {error}
          </Typography>
        )}

        {success && (
          <Typography variant='body2' color='primary' mb={2}>
            {success}
          </Typography>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Username"
            placeholder="Username"
            fullWidth
            required
            margin="normal"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <TextField
            label="Email"
            placeholder="Email"
            fullWidth
            required
            margin="normal"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            placeholder="Password"
            fullWidth
            required
            margin="normal"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={toggleShowPassword}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Confirm Password"
            placeholder="Confirm Password"
            fullWidth
            required
            margin="normal"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            type="submit"
            sx={{ py: 1.5, mt: 2, mb: 2 }}
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </Button>
        </Box>

        <Typography variant="body2" color="text.secondary">
          Already have an account?{' '}
          <Link component={NextLink} href="/login" underline="hover" tabIndex={-1}>
            Login
          </Link>
        </Typography>
      </Paper>
    </Box>
  )
}
