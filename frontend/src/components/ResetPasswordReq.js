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

export default function ResetPasswordReq() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetch(`${API_BASE}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Gagal mengirim permintaan reset')
      }

      setSuccess(data.message || 'Silakan lanjut ke halaman reset password baru.')

      // Contoh: redirect ke form password baru setelah 1.5 detik
      setTimeout(() => {
        router.push('/reset-password/new')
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
          Reset Password
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={4}>
          Please enter your registered email here!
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

          <Button
            variant="contained"
            color="primary"
            fullWidth
            type="submit"
            sx={{ py: 1.5, mt: 2 }}
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit'}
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
//   Box,
//   Button,
//   TextField,
//   Typography,
//   Paper,
//   Avatar,
// } from '@mui/material'
// import 'animate.css'

// export default function ResetPasswordReq() {
//   const [email, setEmail] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   const router = useRouter()

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     try {
//       // TODO: nanti bisa  panggil API reset password
//       router.push('/reset-password/new')
//     } catch (err) {
//       console.error(err)
//       setError('Terjadi kesalahan, coba lagi.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         width: '100%',
//         backgroundImage: `url('https://media.istockphoto.com/id/1349881361/id/foto/kasir-ceria-di-sebuah-toko-tersenyum-ke-arah-kamera-dengan-senyum-bergigi.webp?a=1&b=1&s=612x612&w=0&k=20&c=oDBC2k_85z_u6ctwOc7lvMauqLpjOAMaGh83SrCSaPw=')`,
//         backgroundRepeat: 'no-repeat',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: { xs: 'center', md: 'flex-start' },
//         p: 2,
//         px: { xs: 2, md: 8 },
//       }}
//     >
//       <Paper
//         elevation={8}
//         sx={{
//           maxWidth: 380,
//           width: '100%',
//           p: 3,
//           borderRadius: 3,
//           bgcolor: 'rgba(255,255,255,0.95)',
//           textAlign: 'center',
//           ml: { xs: 0, md: 4 },
//         }}
//         className="animate__animated animate__pulse"
//       >
//         <Avatar
//           sx={{
//             bgcolor: 'primary.main',
//             width: 56,
//             height: 56,
//             margin: '0 auto 16px',
//             fontSize: 28,
//           }}
//         >
//           P
//         </Avatar>

//         <Typography variant="subtitle1" color="primary" fontWeight="bold" mb={2}>
//           PadiPos
//         </Typography>

//         <Typography variant="h5" fontWeight="bold" mb={1}>
//           Reset Password
//         </Typography>

//         <Typography variant="body2" color="text.secondary" mb={4}>
//           Please enter your registered email here!
//         </Typography>

//         {error && (
//           <Typography variant="body2" color="error" mb={2}>
//             {error}
//           </Typography>
//         )}

//         <Box component="form" onSubmit={handleSubmit}>
//           <TextField
//             label="Email"
//             placeholder="Email"
//             fullWidth
//             required
//             margin="normal"
//             type="email"
//             autoComplete="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <Button
//             variant="contained"
//             color="primary"
//             fullWidth
//             type="submit"
//             sx={{ py: 1.5, mt: 2 }}
//             disabled={loading}
//           >
//             {loading ? 'Submitting...' : 'Submit'}
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   )
// }
