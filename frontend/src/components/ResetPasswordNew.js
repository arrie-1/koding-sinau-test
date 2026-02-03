'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Avatar,
} from '@mui/material'
import 'animate.css'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000'

export default function ResetPasswordNew() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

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

    try {
      const res = await fetch(`${API_BASE}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Gagal reset password')
      }

      setSuccess(data.message || 'Password berhasil direset')

      setTimeout(() => {
        router.push('/login')
      }, 1500)
    } catch (err) {
      console.error(err)
      setError(err.message || 'Terjadi kesalahan, coba lagi.')
    } finally {
      setLoading(false)
    }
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
          New Password
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={4}>
          Masukkan email dan password barumu!
        </Typography>

        {error && (
          <Typography variant="body2" color="error" mb={2}>
            {error}
          </Typography>
        )}

        {success && (
          <Typography variant="body2" color="primary" mb={2}>
            {success}
          </Typography>
        )}

        <Box component="form" onSubmit={handleSubmit}>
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
            label="Password Baru"
            placeholder="Password Baru"
            fullWidth
            required
            margin="normal"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <TextField
            label="Confirm Password"
            placeholder="Confirm Password"
            fullWidth
            required
            margin="normal"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            type="submit"
            sx={{ py: 1.5, mt: 2 }}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save New Password'}
          </Button>
        </Box>
      </Paper>
    </Box>
  )
}



// 'use client'

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import {
//     Box,
//     Button,
//     TextField,
//     Typography,
//     Paper,
//     Avatar,
//     InputAdornment,
//     IconButton,
// } from '@mui/material'
// import Visibility from '@mui/icons-material/Visibility'
// import VisibilityOff from '@mui/icons-material/VisibilityOff'
// import 'animate.css'

// export default function ResetPasswordNew() {
//     const [password, setPassword] = useState('')
//     const [confirmPassword, setConfirmPassword] = useState('')
//     const [showPassword, setShowPassword] = useState(false)
//     const [error, setError] = useState('')
//     const [loading, setLoading] = useState(false)

//     const router = useRouter()

//     const handleSubmit = async (e) => {
//         e.preventDefault()
//         setLoading(true)
//         setError('')

//         if (password !== confirmPassword) {
//             setError('Password dan Confirm New Password tidak sama')
//             setLoading(false)
//             return
//         }

//         try {
//             // TODO: di sini nanti panggil API reset password (token + password baru)
//             router.push('/login')
//         } catch (err) {
//             console.error(err)
//             setError('Terjadi kesalahan, coba lagi.')
//         } finally {
//             setLoading(false)
//         }
//     }

//     const toggleShowPassword = () => {
//         setShowPassword((show) => !show)
//     }

//     return (
//         <Box
//             sx={{
//                 minHeight: '100vh',
//                 width: '100%',
//                 backgroundImage: `url('https://media.istockphoto.com/id/1349881361/id/foto/kasir-ceria-di-sebuah-toko-tersenyum-ke-arah-kamera-dengan-senyum-bergigi.webp?a=1&b=1&s=612x612&w=0&k=20&c=oDBC2k_85z_u6ctwOc7lvMauqLpjOAMaGh83SrCSaPw=')`,
//                 backgroundRepeat: 'no-repeat',
//                 backgroundSize: 'cover',
//                 backgroundPosition: 'center',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: { xs: 'center', md: 'flex-start' },
//                 p: 2,
//                 px: { xs: 2, md: 8 },
//             }}
//         >
//             <Paper
//                 elevation={8}
//                 sx={{
//                     maxWidth: 380,
//                     width: '100%',
//                     p: 3,
//                     borderRadius: 3,
//                     bgcolor: 'rgba(255,255,255,0.95)',
//                     textAlign: 'center',
//                     ml: { xs: 0, md: 4 },
//                 }}
//                 className="animate__animated animate__pulse"
//             >
//                 <Avatar
//                     sx={{
//                         bgcolor: 'primary.main',
//                         width: 56,
//                         height: 56,
//                         margin: '0 auto 16px',
//                         fontSize: 28,
//                     }}
//                 >
//                     P
//                 </Avatar>

//                 <Typography variant="subtitle1" color="primary" fontWeight="bold" mb={2}>
//                     PadiPos
//                 </Typography>

//                 <Typography variant="h5" fontWeight="bold" mb={1}>
//                     Reset Password
//                 </Typography>

//                 <Typography variant="body2" color="text.secondary" mb={4}>
//                     Please enter your new password and confirm
//                 </Typography>

//                 {error && (
//                     <Typography variant="body2" color="error" mb={2}>
//                         {error}
//                     </Typography>
//                 )}

//                 <Box component="form" onSubmit={handleSubmit}>
//                     <TextField
//                         label="New Password"
//                         placeholder="New Password"
//                         fullWidth
//                         required
//                         margin="normal"
//                         type={showPassword ? 'text' : 'password'}
//                         autoComplete="new-password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         InputProps={{
//                             endAdornment: (
//                                 <InputAdornment position="end">
//                                     <IconButton
//                                         aria-label="toggle password visibility"
//                                         onClick={toggleShowPassword}
//                                         edge="end"
//                                         size="small"
//                                     >
//                                         {showPassword ? <VisibilityOff /> : <Visibility />}
//                                     </IconButton>
//                                 </InputAdornment>
//                             ),
//                         }}
//                     />

//                     <TextField
//                         label="Confirm New Password"
//                         placeholder="Confirm New Password"
//                         fullWidth
//                         required
//                         margin="normal"
//                         type={showPassword ? 'text' : 'password'}
//                         autoComplete="new-password"
//                         value={confirmPassword}
//                         onChange={(e) => setConfirmPassword(e.target.value)}
//                     />

//                     <Button
//                         variant="contained"
//                         color="primary"
//                         fullWidth
//                         type="submit"
//                         sx={{ py: 1.5, mt: 2 }}
//                         disabled={loading}
//                     >
//                         {loading ? 'Resetting...' : 'Reset Password'}
//                     </Button>
//                 </Box>
//             </Paper>
//         </Box>
//     )
// }
