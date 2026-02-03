'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../lib/useAuth'
import NextLink from 'next/link'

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

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const login = useAuth((state) => state.login)
  const router = useRouter()

  const toggleShowPassword = () => {
    setShowPassword((show) => !show)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Login gagal')
      }

      // simpan ke global store
      login({
        user: data.user,
        token: data.token,
      })

      // opsional simpan token
      if (data.token) {
        localStorage.setItem('token', data.token)
      }

      router.push('/dashboard')
    } catch (err) {
      console.error(err)
      setError(err.message || 'Terjadi kesalahan saat login')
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
          maxWidth: 350,
          width: '100%',
          p: 2,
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
          Please enter your username and password here!
        </Typography>

        {error && (
          <Typography variant="body2" color="error" mb={2}>
            {error}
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
            label="Password"
            placeholder="Password"
            fullWidth
            required
            margin="normal"
            autoComplete="current-password"
            type={showPassword ? 'text' : 'password'}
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

          <Box sx={{ textAlign: 'right', mb: 3, mt: 1 }}>
            <Link
              component={NextLink}
              href="/reset-password"
              underline="hover"
              variant="body2"
              tabIndex={-1}
            >
              Forget Password?
            </Link>
          </Box>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            type="submit"
            sx={{ py: 1.5, mb: 2 }}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Login'}
          </Button>
        </Box>

        <Typography variant="body2" color="text.secondary">
          Don&apos;t have an account?{' '}
          <Link
            component={NextLink}
            href="/register"
            underline="hover"
            tabIndex={-1}
          >
            Register
          </Link>
        </Typography>
      </Paper>
    </Box>
  )
}




// 'use client'

// import { useState } from 'react'
// import {
//     Box,
//     Button,
//     Link,
//     TextField,
//     Typography,
//     InputAdornment,
//     IconButton,
//     Paper,
//     Avatar,
// } from '@mui/material'
// import Visibility from '@mui/icons-material/Visibility'
// import VisibilityOff from '@mui/icons-material/VisibilityOff'
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
// import 'animate.css'

// export default function LoginPage({ onLoginSuccess }) {
//     const [username, setUsername] = useState('')
//     const [password, setPassword] = useState('')
//     const [showPassword, setShowPassword] = useState(false)
//     const [error, setError] = useState('')
//     const [loading, setLoading] = useState(false)

//     const handleSubmit = (e) => {
//         e.preventDefault()
//         setLoading(true)
//         setError('')

//         if (username === 'admin' && password === 'password') {
//             onLoginSuccess()
//         } else {
//             setError('Username atau Password salah!')
//         }
//         setLoading(false)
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
//                 justifyContent: { xs: 'center', md: 'flex-start'},
//                 p: 2,
//                 px:{ xs:2, md: 8}
//             }}
//         >
//             {/* Form Container */}
//             <Paper
//                 elevation={8}
//                 sx={{
//                     maxWidth: 350,
//                     width: '100%',
//                     p: 2,
//                     borderRadius: 3,
//                     bgcolor: 'rgba(255,255,255,0.95)',
//                     textAlign: 'center',
//                     ml: {xs: 0, md:4}
//                 }}
//                 className='animate__animated animate__pulse'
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
//                     Welcome Back!
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" mb={4}>
//                     Please enter your username and password here!
//                 </Typography>

//                 {error && (
//                     <Typography variant="body2" color="error" mb={2}>
//                         {error}
//                     </Typography>
//                 )}

//                 <Box component="form" onSubmit={handleSubmit}>
//                     <TextField
//                         label="Username"
//                         placeholder="Username"
//                         fullWidth
//                         required
//                         margin="normal"
//                         autoComplete="username"
//                         value={username}
//                         onChange={(e) => setUsername(e.target.value)}
//                     />

//                     <TextField
//                         label="Password"
//                         placeholder="Password"
//                         fullWidth
//                         required
//                         margin="normal"
//                         autoComplete="current-password"
//                         type={showPassword ? 'text' : 'password'}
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

//                     <Box sx={{ textAlign: 'right', mb: 3, mt: 1 }}>
//                         <Link href="#" underline="hover" variant="body2" tabIndex={-1}>
//                             Forget Password?
//                         </Link>
//                     </Box>

//                     <Button
//                         variant="contained"
//                         color="primary"
//                         fullWidth
//                         type="submit"
//                         sx={{ py: 1.5, mb: 2 }}
//                         disabled={loading}
//                     >
//                         {loading ? 'Loading...' : 'Login'}
//                     </Button>
//                 </Box>

//                 <Typography variant="body2" color="text.secondary">
//                     Don&apos;t have an account?{' '}
//                     <Link href="#" underline="hover" tabIndex={-1}>
//                         Register
//                     </Link>
//                 </Typography>
//             </Paper>
//         </Box>
//     )
// }


// 'use client'

// import { useState } from "react"
// import { TextField, Button, Box, Typography, Alert, Container } from "@mui/material"
// import PersonIcon from '@mui/icons-material/Person'
// import LockIcon from '@mui/icons-material/Lock'
// import 'animate.css'

// export default function LoginForm({onLoginSuccess}) {
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')
//     const [error, setError] = useState('')
//     const [loading, setLoading] = useState(false)

//     async function handleSubmit(e) {
//         e.preventDefault()
//         setLoading(true)
//         setError('')

//         if (email === 'admin@contoh.com' && password === 'password') {
//             onLoginSuccess()
//         } else {
//             setError('Email atau Password anda salah !!')
//         }

//         setLoading(false)
//     }

//     return (
//         <Container>
//             <Box
//                 component='form'
//                 onSubmit={handleSubmit}
//                 sx={{
//                     maxWidth: 400,
//                     mx: 'auto',
//                     p: 4,
//                     boxShadow: 3,
//                     borderRadius: 2,
//                     bgcolor: 'background.paper',
//                     alignItems: 'center',
//                 }}
//                 className="bg-white mt-20 max-w-md text-center animate__animated animate__pulse"
//             >

//                 {error && (
//                     <Alert severity="error" sx={{ mb: 2 }}>
//                         {error}
//                     </Alert>
//                 )}
//                 <Typography variant="h4" component='h1' mb={3} textAlign='center' fontWeight='bold'>
//                     LOGIN
//                 </Typography>

//                 <TextField
//                     label='email'
//                     type='email'
//                     fullWidth
//                     margin='normal'
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     InputProps={{
//                         startAdornment: <PersonIcon sx={{ mr: 1, color: 'action.active' }} />,
//                     }}
//                 />
//                 <TextField
//                     label='password'
//                     type='password'
//                     fullWidth
//                     margin='normal'
//                     required
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     InputProps={{
//                         startAdornment: <LockIcon sx={{ mr: 1, color: 'action.active' }} />,
//                     }}
//                 />
//                 <Button
//                     type='submit'
//                     variant='contained'
//                     color='primary'
//                     fullWidth
//                     sx={{ mt: 3, py: 1.5 }}
//                     disabled={loading}
//                     className='bg-green-600 hover:bg-green-700'
//                 >
//                     {loading ? 'loading...' : 'LOGIN'}
//                 </Button>
//             </Box>
//         </Container>
//     )

// }

// 'use client'

// import { useState } from 'react'
// import { TextField, Button, Box, Typography, Alert, Container } from '@mui/material'
// import PersonIcon from '@mui/icons-material/Person'
// import LockIcon from '@mui/icons-material/Lock'

// export default function LoginForm({ onLoginSuccess }) {
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')
//     const [error, setError] = useState('')
//     const [loading, setLoading] = useState(false)

//     async function handleSubmit(e) {
//         e.preventDefault()
//         setLoading(true)
//         setError('')

//         // Validasi sederhana (ganti dengan API backend nanti)
//         if (email === 'admin@contoh.com' && password === 'password') {
//             onLoginSuccess()  // Panggil fungsi redirect dari parent
//         } else {
//             setError('Email atau password salah!')
//         }

//         setLoading(false)
//     }

//     return (
//         <Container className='fixed p-20 text-center' maxWidth={false}>
//             <Box
//                 component="form"
//                 onSubmit={handleSubmit}
//                 sx={{
//                     maxWidth: 400,
//                     mx: 'auto',
//                     p: 4,
//                     boxShadow: 3,
//                     borderRadius: 2,
//                     bgcolor: 'background.paper',
//                     alignItems: 'center'
//                 }}
//                 className="bg-white max-w-md mt-20"
//             >
//                 <Typography variant="h4" component="h1" mb={3} textAlign="center">
//                     Login
//                 </Typography>

//                 {error && (
//                     <Alert severity="error" sx={{ mb: 2 }}>
//                         {error}
//                     </Alert>
//                 )}

//                 <TextField
//                     label="Email"
//                     type="email"
//                     fullWidth
//                     margin="normal"
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     InputProps={{
//                         startAdornment: <PersonIcon sx={{ mr: 1, color: 'action.active' }} />,
//                     }}
//                 />

//                 <TextField
//                     label="Password"
//                     type="password"
//                     fullWidth
//                     margin="normal"
//                     required
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     InputProps={{
//                         startAdornment: <LockIcon sx={{ mr: 1, color: 'action.active' }} />,
//                     }}
//                 />

//                 <Button
//                     type="submit"
//                     variant="contained"
//                     color="primary"
//                     fullWidth
//                     sx={{ mt: 3, py: 1.5 }}
//                     disabled={loading}
//                     className="bg-green-600 hover:bg-green-700"
//                 >
//                     {loading ? 'Loading...' : 'Login'}
//                 </Button>
//             </Box>
//         </Container>
//     )
// }