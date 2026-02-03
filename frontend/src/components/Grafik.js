'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../lib/useAuth'

import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  InputAdornment,
  Grid,
  TextField,
  Dialog,
  DialogContent,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material'

import {
  TrendingUp,
  Inventory,
  AttachMoney,
  ShoppingCart,
  Restaurant,
  LocalDrink,
  Cake,
  OpenInNewOutlined,
  CalendarMonth,
  ExpandMoreOutlined,
  Close as CloseIcon
} from '@mui/icons-material'

import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function Dashboard() {

  const [summary] = useState({
    totalOrders: 500,
    totalSales: 10_000_000,
    allMenuOrders: 1000,
    foods: 500,
    beverages: 300,
    desserts: 200,
  })

  // ===== DATA POP UP =====
  const foodsData = [
    { name: 'Gado-gado Spesial', totalSales: 10 },
    { name: 'Ketoprak', totalSales: 5 },
    { name: 'Siomay', totalSales: 3 },
    { name: 'Batagor', totalSales: 2 },
    { name: 'Bakso', totalSales: 2 },
    { name: 'Mie Ayam', totalSales: 2 },
  ]


  const [openFoods, setOpenFoods] = useState(false)
  const [foodsSearch, setFoodsSearch] = useState('')

  const filteredFoods = foodsData.filter((item) =>
    item.name.toLowerCase().includes(foodsSearch.toLowerCase())
  )

  const beveragesData = [
    { name: 'Ice Tea', totalSales: 10 },
    { name: 'Coffe', totalSales: 5 },
    { name: 'Matcha Latte', totalSales: 3 },
    { name: 'Milkshake', totalSales: 2 },
    { name: 'Juice', totalSales: 2 },
    { name: 'Ice Chocolate', totalSales: 2 },
    { name: 'Soda', totalSales: 1 },
    { name: 'Mineral Water', totalSales: 0 },
  ]
  const [openBeverages, setOpenBeverages] = useState(false)
  const [beveragesSearch, setBeveragesSearch] = useState('')

  const filteredBeverages = beveragesData.filter((item) =>
    item.name.toLowerCase().includes(beveragesSearch.toLowerCase())
  )

  const dessertsData = [
    { name: 'Ice Cream', totalSales: 10 },
    { name: 'Smothie', totalSales: 5 },
    { name: 'Waffle', totalSales: 3 },
    { name: 'Donut', totalSales: 2 },
    { name: 'Tiramisu', totalSales: 2 },
    { name: 'Brownies', totalSales: 2 },
    { name: 'Pancake', totalSales: 1 },
    { name: 'Pudding', totalSales: 0 },
  ]
  const [openDesserts, setOpenDesserts] = useState(false)
  const [dessertsSearch, setDessertsSearch] = useState('')

  const filteredDesserts = dessertsData.filter((item) =>
    item.name.toLowerCase().includes(dessertsSearch.toLowerCase())
  )

  // ====== Tanggal Hari Ini =====
  const [todayText, setTodayText] = useState('')

  useEffect(() => {
    const now = new Date()
    const opts = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }

    const formatted = now.toLocaleDateString('id-ID', opts).replace(',', '')
    setTodayText(formatted)
  }, [])

  const isAuthenticated = useAuth((s) => s.isAuthenticated)
  const router = useRouter()

  // Protect, jika diam dan di refresh akan kembali ke login
  // useEffect(() => {
  //   if (!isAuthenticated) router.replace('/login')
  // }, [isAuthenticated, router])
  // if (!isAuthenticated) return null

  // ======= DATA GRAFIK TOTAL OMZET ======
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Food',
        data: [150000, 90000, 240000, 60000, 80000, 45000, 70000],
        backgroundColor: '#1D4ED8',
      },
      {
        label: 'Beverage',
        data: [30000, 20000, 50000, 80000, 120000, 90000, 95000],
        backgroundColor: '#3B82F6'
      },
      {
        label: 'Dessert',
        data: [15000, 10000, 20000, 40000, 60000, 30000, 45000],
        backgroundColor: '#93C5FD',
      }
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callback: {
          label: (ctx) => `Rp ${ctx.parsed.y.toLocaleString('id-ID')}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        grid: { borderDash: [4, 4] },
        ticks: {
          callback: (value) => `${value / 1000} k`,
        },
      },
    }
  }

  // style CardContent, agar lebih rapih
  const summaryCardContentSx = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    minHeight: 90,
    gap: 0.5,
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        bgcolor: 'yellow',
        p: 0,
      }}
    >
      {/* HEADER + SEARCH + TANGGAL */}
      {/* <Box
        sx={{
          px: 3,
          py: 2,
          bgcolor: 'white',
          borderBottom: '1px solid red',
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
      </Box> */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
          px: 3,
          py: 2,
        }}
      >
        <Typography variant='h5' fontWeight='bold'>
          Dashboard
        </Typography>

        <Typography variant='caption' color='text-secondary'>
          {todayText}
        </Typography>
      </Box>

      {/* ISI DASHBOARD */}

      <Box sx={{ p: 3 }}
      >
        {/* ===== SUMMARY CARD ==== */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {/* Total Orders */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Card sx={{ borderRadius: 3, height: '100%' }}>
              <CardContent sx={summaryCardContentSx}>
                <Typography variant='caption' color='text.secondary' fontWeight='bold'>
                  Total Orders
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <ShoppingCart fontSize='small' sx={{ color: '#1D4ED8' }} />
                  <Typography variant='h6' fontWeight='bold'>
                    {summary.totalOrders}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Total Omzet */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Card sx={{ borderRadius: 3, height: '100%' }}>
              <CardContent sx={summaryCardContentSx}>
                <Typography variant='caption' color='text.secondary' fontWeight='bold'>
                  Total Omzet
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <AttachMoney fontSize='small' sx={{ color: '#1D4ED8' }} />
                  <Typography variant='h6' fontWeight='bold'>
                    Rp {summary.totalSales.toLocaleString('id-ID')}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* All Menu Orders */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Card sx={{ borderRadius: 3, height: '100%' }}>
              <CardContent sx={summaryCardContentSx}>
                <Typography variant='caption' color='text.secondary' fontWeight='bold'>
                  All Menu Orders
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Inventory fontSize='small' sx={{ color: '#1D4ED8' }} />
                  <Typography variant='h6' fontWeight='bold'>
                    {summary.allMenuOrders}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Foods */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Card sx={{ borderRadius: 3, height: '100%', position: 'relative' }}>
              <CardContent sx={{ summaryCardContentSx, pb: 6, position: 'relative' }}>
                <Typography variant='caption' color='text.secondary' fontWeight='bold'>
                  Foods
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Restaurant fontSize='small' sx={{ color: '#1D4ED8' }} />
                  <Typography variant='h6' fontWeight='bold'>
                    {summary.foods}
                  </Typography>
                  <IconButton
                    size='small'
                    onClick={() => setOpenFoods(true)}
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      ml: 0.5
                    }}>
                    <OpenInNewOutlined fontSize='inherit' color='primary' />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Beverages */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Card sx={{ borderRadius: 3, height: '100%', position: 'relative' }}>
              <CardContent sx={{ summaryCardContentSx, pb: 6, position: 'relative' }}>
                <Typography variant='caption' color='text.secondary' fontWeight='bold'>
                  Beverages
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <LocalDrink fontSize='small' sx={{ color: '#1D4ED8' }} />
                  <Typography variant='h6' fontWeight='bold'>
                    {summary.beverages}
                  </Typography>
                  <IconButton size='small'
                    onClick={() => setOpenBeverages(true)}
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      ml: 0.5
                    }}>
                    <OpenInNewOutlined fontSize='inherit' color='primary' />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Desserts */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Card sx={{ borderRadius: 3, height: '100%', position: 'relative' }}>
              <CardContent sx={{ summaryCardContentSx, pb: 6, position: 'relative' }}>
                <Typography variant='caption' color='text.secondary' fontWeight='bold'>
                  Desserts
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Cake fontSize='small' sx={{ color: '#1D4ED8' }} />
                  <Typography variant='h6' fontWeight='bold'>
                    {summary.desserts}
                  </Typography>
                  <IconButton
                    size='small'
                    onClick={() => setOpenDesserts(true)}
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      ml: 0.5
                    }}>
                    <OpenInNewOutlined fontSize='inherit' color='primary' />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* ===== CARD TOTAL OMZET + CHART ===== */}
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2,
                mb: 4,
              }}
            >
              <Typography variant='h6' fontWeight='bold' mb={2}>
                Total Omzet
              </Typography>

              {/* Filter Bar */}
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 2,
                  justifyContent: 'flex-end',
                }}
              >
                <TextField
                  size='small'
                  placeholder='Start date'
                  sx={{ width: 200, bgcolor: 'white' }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton size='small'>
                          <CalendarMonth fontSize='small' opacity='50%' />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
                <TextField
                  size='small'
                  placeholder='Finish date'
                  sx={{ width: 200, bgcolor: 'white' }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton size='small'>
                          <CalendarMonth fontSize='small' opacity='50%' />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
                <TextField
                  size='small'
                  placeholder='Select Category'
                  sx={{ width: 200, bgcolor: 'white' }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton size='small'>
                          <ExpandMoreOutlined fontSize='small' opacity='50%' />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Box>
            </Box>

            {/* Chart */}

            <Box sx={{ height: 340 }}>
              <Bar data={chartData} options={chartOptions} />
            </Box>
          </CardContent>
        </Card>

      </Box>

      {/* ==== POPUP FOODS ==== */}
      <Dialog
        open={openFoods}
        onClose={() => setOpenFoods(false)}
        // fullWidth  
        maxWidth='sm'
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogContent>
          {/* Header Popup */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 1,
              py: 2,
              borderBottom: '1px solid #E5E7EB',
            }}
          >
            <Typography variant='h6' fontWeight='bold'>
              Foods
            </Typography>
            <IconButton size='small' onClick={() => setOpenFoods()}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Search Bar */}
          <Box sx={{ px: 1, pt: 2, pb: 1 }}>
            <TextField
              fullWidth
              size='small'
              placeholder='Enter the keyword here ...'
              value={foodsSearch}
              onChange={(e) => setFoodsSearch(e.target.value)}
              sx={{ bgcolor: '#F5F5F5', borderRadius: 2 }}
            />
          </Box>

          {/* Tabel */}
          <Box sx={{ px: 1, pb: 3 }}>
            <Table size='small'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }} className='bg-gray-200'>Menu Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} className='bg-gray-200'>Total Sales</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredFoods.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{row.totalSales}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </DialogContent>
      </Dialog>

      {/* ==== POPUP BEVERAGES ==== */}
      <Dialog
        open={openBeverages}
        onClose={() => setOpenBeverages(false)}
        // fullWidth  
        maxWidth='sm'
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogContent>
          {/* Header Popup */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 1,
              py: 2,
              borderBottom: '1px solid #E5E7EB',
            }}
          >
            <Typography variant='h6' fontWeight='bold'>
              Beverages
            </Typography>
            <IconButton size='small' onClick={() => setOpenBeverages()}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Search Bar */}
          <Box sx={{ px: 1, pt: 2, pb: 1 }}>
            <TextField
              fullWidth
              size='small'
              placeholder='Enter the keyword here ...'
              value={beveragesSearch}
              onChange={(e) => setBeveragesSearch(e.target.value)}
              sx={{ bgcolor: '#F5F5F5', borderRadius: 2 }}
            />
          </Box>

          {/* Tabel */}
          <Box sx={{ px: 1, pb: 3 }}>
            <Table size='small'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }} className='bg-gray-200'>Menu Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} className='bg-gray-200'>Total Sales</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredBeverages.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{row.totalSales}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </DialogContent>
      </Dialog>

      {/* ==== POPUP DESSERTS ==== */}
      <Dialog
        open={openDesserts}
        onClose={() => setOpenDesserts(false)}
        // fullWidth  
        maxWidth='sm'
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogContent>
          {/* Header Popup */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 1,
              py: 2,
              borderBottom: '1px solid #E5E7EB',
            }}
          >
            <Typography variant='h6' fontWeight='bold'>
              Desserts
            </Typography>
            <IconButton size='small' onClick={() => setOpenDesserts()}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Search Bar */}
          <Box sx={{ px: 1, pt: 2, pb: 1 }}>
            <TextField
              fullWidth
              size='small'
              placeholder='Enter the keyword here ...'
              value={dessertsSearch}
              onChange={(e) => setDessertsSearch(e.target.value)}
              sx={{ bgcolor: '#F5F5F5', borderRadius: 2 }}
            />
          </Box>

          {/* Tabel */}
          <Box sx={{ px: 1, pb: 3 }}>
            <Table size='small'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }} className='bg-gray-200'>Menu Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} className='bg-gray-200'>Total Sales</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDesserts.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell sx={{ textAlign: 'center' }}>{row.totalSales}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  )
}





// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation'
// import { useAuth } from '../lib/useAuth'

// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   TextField,
//   IconButton,
//   InputAdornment,
// } from '@mui/material'
// import Grid from '@mui/material/Grid'
// import {
//   TrendingUp,
//   Inventory,
//   AttachMoney,
//   ShoppingCart,
//   Restaurant,
//   LocalDrink,
//   Cake,
//   OpenInNewOutlined,
//   CalendarMonth,
//   ExpandMoreOutlined,
// } from '@mui/icons-material'

// import { Bar } from 'react-chartjs-2'
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js'

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

// export default function Dashboard() {
//   // ====== DUMMY DATA RINGKASAN ======
//   const [summary] = useState({
//     totalOrders: 500,
//     totalSales: 10_000_000,
//     allMenuOrders: 1000,
//     foods: 500,
//     beverages: 300,
//     desserts: 200,
//   })

//   // ====== TANGGAL HARI INI (REAL TIME) ======
//   const [todayText, setTodayText] = useState('')

//   useEffect(() => {
//     const now = new Date()
//     const opts = {
//       weekday: 'long',
//       day: 'numeric',
//       month: 'long',
//       year: 'numeric',
//     }
//     // contoh: "Senin, 20 Januari 2026" -> buang koma
//     const formatted = now.toLocaleDateString('id-ID', opts).replace(',', '')
//     setTodayText(formatted)
//   }, [])

//   // ====== AUTH GUARD (ZUSTAND) – opsional ======
//   const isAuthenticated = useAuth((s) => s.isAuthenticated)
//   const router = useRouter()

//   // Kalau mau di-protect, buka komentar ini:
//   // useEffect(() => {
//   //   if (!isAuthenticated) router.replace('/login')
//   // }, [isAuthenticated, router])
//   //
//   // if (!isAuthenticated) return null

//   // ====== DATA GRAFIK TOTAL OMZET ======
//   const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

//   const chartData = {
//     labels,
//     datasets: [
//       {
//         label: 'Food',
//         data: [150000, 90000, 240000, 60000, 80000, 45000, 70000],
//         backgroundColor: '#1D4ED8',
//       },
//       {
//         label: 'Beverage',
//         data: [30000, 20000, 50000, 80000, 120000, 90000, 95000],
//         backgroundColor: '#3B82F6',
//       },
//       {
//         label: 'Dessert',
//         data: [15000, 10000, 20000, 40000, 60000, 30000, 45000],
//         backgroundColor: '#93C5FD',
//       },
//     ],
//   }

//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: { position: 'bottom' },
//       tooltip: {
//         callbacks: {
//           label: (ctx) => `Rp ${ctx.parsed.y.toLocaleString('id-ID')}`,
//         },
//       },
//     },
//     scales: {
//       x: {
//         grid: { display: false },
//       },
//       y: {
//         beginAtZero: true,
//         grid: { borderDash: [4, 4] },
//         ticks: {
//           callback: (value) => `${value / 1000}k`,
//         },
//       },
//     },
//   }

//   // style CardContent untuk summary supaya rapi
//   const summaryCardContentSx = {
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'flex-start',
//     justifyContent: 'center',
//     minHeight: 90,
//     gap: 0.5,
//   }

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         width: '100%',
//         bgcolor: '#F5F7FB',
//         p: 0,
//       }}
//     >
//       {/* HEADER + SEARCH + TANGGAL */}
//       <Box
//         sx={{
//           px: 3,
//           py: 2,
//           bgcolor: 'white',
//           borderBottom: '1px solid #E5E7EB',
//         }}
//       >
//         <Box
//           sx={{
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             mb: 2,
//           }}
//         >
//           <Typography variant="h5" fontWeight="bold">
//             Dashboard
//           </Typography>

//           <Typography variant="caption" color="text.secondary">
//             {todayText}
//           </Typography>
//         </Box>

//         <TextField
//           placeholder="Enter the keyword here..."
//           size="small"
//           fullWidth
//           sx={{
//             maxWidth: 420,
//             bgcolor: 'white',
//             borderRadius: 3,
//           }}
//         />
//       </Box>

//       {/* ISI DASHBOARD */}
//       <Box sx={{ p: 3 }}>
//         {/* ====== SUMMARY CARDS ====== */}
//         <Grid container spacing={2} sx={{ mb: 3 }}>
//           {/* Total Orders */}
//           <Grid size={{ xs: 12, sm: 6, md: 2 }}>
//             <Card sx={{ borderRadius: 3, height: '100%' }}>
//               <CardContent sx={summaryCardContentSx}>
//                 <Typography variant='caption' color="text.secondary">
//                   Total Orders
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                   <ShoppingCart fontSize="small" sx={{ color: '#1D4ED8' }} />
//                   <Typography variant="h6" fontWeight="bold">
//                     {summary.totalOrders}
//                   </Typography>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>

//           {/* Total Omzet */}
//           <Grid size={{ xs: 12, sm: 6, md: 2 }}>
//             <Card sx={{ borderRadius: 3, height: '100%' }}>
//               <CardContent sx={summaryCardContentSx}>
//                 <Typography variant="caption" color="text.secondary">
//                   Total Omzet
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                   <AttachMoney fontSize="small" sx={{ color: '#1D4ED8' }} />
//                   <Typography
//                     variant="subtitle1"
//                     fontWeight="bold"
//                     color="primary"
//                   >
//                     Rp {summary.totalSales.toLocaleString('id-ID')}
//                   </Typography>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>

//           {/* All Menu Orders */}
//           <Grid size={{ xs: 12, sm: 6, md: 2 }}>
//             <Card sx={{ borderRadius: 3, height: '100%' }}>
//               <CardContent sx={summaryCardContentSx}>
//                 <Typography variant="caption" color="text.secondary">
//                   All Menu Orders
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                   <Inventory fontSize="small" sx={{ color: '#1D4ED8' }} />
//                   <Typography variant="h6" fontWeight="bold">
//                     {summary.allMenuOrders}
//                   </Typography>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>

//           {/* Foods */}
//           <Grid size={{ xs: 12, sm: 6, md: 2 }}>
//             <Card sx={{ borderRadius: 3, height: '100%' }}>
//               <CardContent sx={summaryCardContentSx}>
//                 <Typography variant='caption' color='text.secondary' fontWeight='bold'>
//                   Foods
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                   <Restaurant fontSize="small" sx={{ color: '#1D4ED8' }} />
//                   <Typography variant="h6" fontWeight="bold">
//                     {summary.foods}
//                   </Typography>
//                   <IconButton size="small" sx={{ ml: 0.5 }}>
//                     <OpenInNewOutlined fontSize="inherit" color='primary' />
//                   </IconButton>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>

//           {/* Beverages */}
//           <Grid size={{ xs: 12, sm: 6, md: 2 }}>
//             <Card sx={{ borderRadius: 3, height: '100%' }}>
//               <CardContent sx={summaryCardContentSx}>
//                 <Typography variant="caption" color="text.secondary" fontWeight='bold'>
//                   Beverages
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                   <LocalDrink fontSize="small" sx={{ color: '#1D4ED8' }} />
//                   <Typography variant="h6" fontWeight="bold">
//                     {summary.beverages}
//                   </Typography>
//                   <IconButton size="small" sx={{ ml: 0.5 }}>
//                     <OpenInNewOutlined fontSize="inherit" color='primary'/>
//                   </IconButton>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>

//           {/* Desserts */}
//           <Grid size={{ xs: 12, sm: 6, md: 2 }}>
//             <Card sx={{ borderRadius: 3, height: '100%' }}>
//               <CardContent sx={summaryCardContentSx}>
//                 <Typography variant='caption' color='text.secondary' fontWeight='bold'>
//                   Desserts
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                   <Cake fontSize="small" sx={{ color: '#1D4ED8' }} />
//                   <Typography variant="h6" fontWeight="bold">
//                     {summary.desserts}
//                   </Typography>
//                   <IconButton size='small' sx={{ ml: 0.5 }}>
//                     <OpenInNewOutlined fontSize='inherit' color='primary'/>
//                   </IconButton>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>
//         </Grid>

//         {/* ====== CARD TOTAL OMZET + CHART ====== */}
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent>
//             <Box
//               sx={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 alignItems: 'center',
//                 flexWrap: 'wrap',
//                 gap: 2,
//                 mb: 4,
//               }}
//             >
//               <Typography variant="h6" fontWeight="bold" mb={2}>
//                 Total Omzet
//               </Typography>


//               {/* Filter bar */}
//               <Box
//                 sx={{
//                   display: 'flex',
//                   flexWrap: 'wrap',
//                   gap: 2,
//                   justifyContent: 'flex-end',
//                 }}
//               >
//                 <TextField
//                   size="small"
//                   placeholder="Start date"
//                   sx={{ width: 200, bgcolor: 'white' }}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton size='small'>
//                           <CalendarMonth fontSize='small' opacity='50%'/>
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//                 <TextField
//                   size="small"
//                   placeholder="Finish date"
//                   sx={{ width: 200, bgcolor: 'white' }}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton size='small'>
//                           <CalendarMonth fontSize='small' opacity='50%'/>
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//                 <TextField
//                   size="small"
//                   placeholder="Select Category"
//                   sx={{ width: 220, bgcolor: 'white' }}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton size='small'>
//                           <ExpandMoreOutlined fontSize='small' opacity='50%'/>
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//               </Box>
//             </Box>

//             {/* Chart */}
//             <Box sx={{ height: 340 }}>
//               <Bar data={chartData} options={chartOptions} />
//             </Box>
//           </CardContent>
//         </Card>
//       </Box>
//     </Box>
//   )
// }






// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation'      // ⬅️ pakai next/navigation
// import { useAuth } from '../lib/useAuth'

// import {
//   Card,
//   CardContent,
//   Typography,
//   Grid,
//   Button,
//   List,
//   ListItem,
//   ListItemText,
// } from '@mui/material'
// import {
//   TrendingUp,
//   Inventory,
//   AttachMoney,
//   ShoppingCart,
// } from '@mui/icons-material'

// import { Line } from 'react-chartjs-2'
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js'

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend
// )

// export default function Dashboard() {
//   const [summary, setSummary] = useState({
//     totalSales: 1500000,
//     lowStockItems: 5,
//     totalProducts: 120,
//     todayTransactions: 25,
//   })

//   const [recentTransactions] = useState([
//     { id: '001', amount: 150000, date: '2024-10-01' },
//     { id: '002', amount: 200000, date: '2024-10-01' },
//     { id: '003', amount: 75000, date: '2024-10-01' },
//   ])

//   // --- Auth (Zustand) + proteksi route ---
//   const user = useAuth((state) => state.user)
//   const isAuthenticated = useAuth((state) => state.isAuthenticated)
//   const router = useRouter()

//   useEffect(() => {
//     if (!isAuthenticated) {
//       router.replace('/login')
//     }
//   }, [isAuthenticated, router])

//   if (!isAuthenticated) {
//     return null
//   }

//   // Data untuk grafik penjualan harian (dummy)
//   const chartData = {
//     labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
//     datasets: [
//       {
//         label: 'Penjualan Harian (Rp)',
//         data: [500000, 700000, 600000, 800000, 900000, 750000, 650000],
//         borderColor: 'rgb(75, 192, 192)',
//         backgroundColor: 'rgba(75, 192, 192, 0.2)',
//       },
//     ],
//   }

//   // Simulasi fetch data dari API (nanti bisa dipakai)
//   // useEffect(() => {
//   //   fetch('/api/dashboard-summary')
//   //     .then((res) => res.json())
//   //     .then(setSummary)
//   // }, [])

//   return (
//     <div className="p-6 bg-red-50 min-h-screen w-full px-6">
//       <h1 className="text-3xl font-bold mb-2 text-gray-800">Harian</h1>
//       {user && (
//         <p className="text-gray-600 mb-6">
//           Selamat datang, <span className="font-semibold">{user.username}</span>
//         </p>
//       )}

//       {/* Summary Cards */}
//       <Grid container spacing={3} className="mb-6">
//         <Grid item xs={12} sm={6} md={3}>
//           <Card className="shadow-md hover:shadow-lg transition-shadow">
//             <CardContent className="flex items-center">
//               <AttachMoney className="text-green-500 mr-4 text-3xl" />
//               <div>
//                 <Typography variant="h6" className="text-gray-600">
//                   Total Penjualan Hari Ini
//                 </Typography>
//                 <Typography variant="h4" className="font-bold text-green-600">
//                   Rp {summary.totalSales.toLocaleString()}
//                 </Typography>
//               </div>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card className="shadow-md hover:shadow-lg transition-shadow">
//             <CardContent className="flex items-center">
//               <ShoppingCart className="text-blue-500 mr-4 text-3xl" />
//               <div>
//                 <Typography variant="h6" className="text-gray-600">
//                   Transaksi Hari Ini
//                 </Typography>
//                 <Typography variant="h4" className="font-bold text-blue-600">
//                   {summary.todayTransactions}
//                 </Typography>
//               </div>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card className="shadow-md hover:shadow-lg transition-shadow">
//             <CardContent className="flex items-center">
//               <Inventory className="text-orange-500 mr-4 text-3xl" />
//               <div>
//                 <Typography variant="h6" className="text-gray-600">
//                   Produk Total
//                 </Typography>
//                 <Typography variant="h4" className="font-bold text-orange-600">
//                   {summary.totalProducts}
//                 </Typography>
//               </div>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card className="shadow-md hover:shadow-lg transition-shadow">
//             <CardContent className="flex items-center">
//               <TrendingUp className="text-red-500 mr-4 text-3xl" />
//               <div>
//                 <Typography variant="h6" className="text-gray-600">
//                   Stok Rendah
//                 </Typography>
//                 <Typography variant="h4" className="font-bold text-red-600">
//                   {summary.lowStockItems}
//                 </Typography>
//               </div>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Chart Penjualan */}
//       <Grid container spacing={3} className="mb-6">
//         <Grid item xs={12} md={8}>
//           <Card className="shadow-md">
//             <CardContent>
//               <Typography variant="h5" className="mb-4">
//                 Grafik Penjualan Mingguan
//               </Typography>
//               <Line data={chartData} />
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Card className="shadow-md">
//             <CardContent>
//               <Typography variant="h5" className="mb-4">
//                 Transaksi Terbaru
//               </Typography>
//               <List>
//                 {recentTransactions.map((transaction) => (
//                   <ListItem key={transaction.id} divider>
//                     <ListItemText
//                       primary={`Transaksi #${transaction.id}`}
//                       secondary={`Rp ${transaction.amount.toLocaleString()} - ${transaction.date}`}
//                     />
//                   </ListItem>
//                 ))}
//               </List>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Quick Actions */}
//       <Card className="shadow-md">
//         <CardContent>
//           <Typography variant="h5" className="mb-4">
//             Aksi Cepat
//           </Typography>
//           <div className="flex flex-wrap gap-4">
//             <Button
//               variant="contained"
//               color="primary"
//               startIcon={<ShoppingCart />}
//             >
//               Buat Transaksi
//             </Button>
//             <Button
//               variant="outlined"
//               color="primary"
//               startIcon={<Inventory />}
//             >
//               Tambah Produk
//             </Button>
//             <Button
//               variant="outlined"
//               color="secondary"
//               startIcon={<TrendingUp />}
//             >
//               Lihat Laporan
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }


// 'use client'

// import { useState, useEffect } from 'react'
// import { Card, CardContent, Typography, Grid, Button, List, ListItem, ListItemText, Container } from '@mui/material'
// import { TrendingUp, Inventory, AttachMoney, ShoppingCart } from '@mui/icons-material'
// import { Line } from 'react-chartjs-2'
// import {
//     Chart as ChartJS,
//     CategoryScale,
//     LinearScale,
//     PointElement,
//     LineElement,
//     Title,
//     Tooltip,
//     Legend,
// } from 'chart.js'

// ChartJS.register(
//     CategoryScale,
//     LinearScale,
//     PointElement,
//     LineElement,
//     Title,
//     Tooltip,
//     Legend
// )

// export default function Dashboard() {
//     const [summary, setSummary] = useState({
//         totalSales: 1500000,
//         lowStockItems: 5,
//         totalProducts: 120,
//         todayTransactions: 25,
//     })

//     const [recentTransactions] = useState([
//         { id: '001', amount: 150000, date: '2024-10-01' },
//         { id: '002', amount: 200000, date: '2024-10-01' },
//         { id: '003', amount: 75000, date: '2024-10-01' },
//     ])

//     // Data untuk grafik penjualan harian (dummy)
//     const chartData = {
//         labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
//         datasets: [
//             {
//                 label: 'Penjualan Harian (Rp)',
//                 data: [500000, 700000, 600000, 800000, 900000, 750000, 650000],
//                 borderColor: 'rgb(75, 192, 192)',
//                 backgroundColor: 'rgba(75, 192, 192, 0.2)',
//             },
//         ],
//     }

//     // Simulasi fetch data dari API
//     useEffect(() => {
//         // fetch('/api/dashboard-summary').then(res => res.json()).then(setSummary)
//     }, [])

//     return (
//         <div className="p-6 bg-red-50 min-h-screen w-full px-6">
//             <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard POS</h1>

//             {/* Summary Cards */}
//             <Grid container spacing={3} className="mb-6 bg-blue-700">
//                 <Grid item xs={12} sm={6} md={3} className='flex'>
//                     <Card className="shadow-md hover:shadow-lg transition-shadow">
//                         <CardContent className="flex items-center">
//                             <AttachMoney className="text-green-500 mr-4 text-3xl" />
//                             <div>
//                                 <Typography variant="h6" className="text-gray-600">Total Penjualan Hari Ini</Typography>
//                                 <Typography variant="h4" className="font-bold text-green-600">
//                                     Rp {summary.totalSales.toLocaleString()}
//                                 </Typography>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6} md={3}>
//                     <Card className="shadow-md hover:shadow-lg transition-shadow">
//                         <CardContent className="flex items-center">
//                             <ShoppingCart className="text-blue-500 mr-4 text-3xl" />
//                             <div>
//                                 <Typography variant="h6" className="text-gray-600">Transaksi Hari Ini</Typography>
//                                 <Typography variant="h4" className="font-bold text-blue-600">
//                                     {summary.todayTransactions}
//                                 </Typography>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6} md={3}>
//                     <Card className="shadow-md hover:shadow-lg transition-shadow">
//                         <CardContent className="flex items-center">
//                             <Inventory className="text-orange-500 mr-4 text-3xl" />
//                             <div>
//                                 <Typography variant="h6" className="text-gray-600">Produk Total</Typography>
//                                 <Typography variant="h4" className="font-bold text-orange-600">
//                                     {summary.totalProducts}
//                                 </Typography>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6} md={3}>
//                     <Card className="shadow-md hover:shadow-lg transition-shadow">
//                         <CardContent className="flex items-center">
//                             <TrendingUp className="text-red-500 mr-4 text-3xl" />
//                             <div>
//                                 <Typography variant="h6" className="text-gray-600">Stok Rendah</Typography>
//                                 <Typography variant="h4" className="font-bold text-red-600">
//                                     {summary.lowStockItems}
//                                 </Typography>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </Grid>
//             </Grid>

//             {/* Chart Penjualan */}
//             <Grid container spacing={3} className="mb-6">
//                 <Grid item xs={12} md={8}>
//                     <Card className="shadow-md">
//                         <CardContent>
//                             <Typography variant="h5" className="mb-4">Grafik Penjualan Mingguan</Typography>
//                             <Line data={chartData} />
//                         </CardContent>
//                     </Card>
//                 </Grid>
//                 <Grid item xs={12} md={4}>
//                     <Card className="shadow-md">
//                         <CardContent>
//                             <Typography variant="h5" className="mb-4">Transaksi Terbaru</Typography>
//                             <List>
//                                 {recentTransactions.map((transaction) => (
//                                     <ListItem key={transaction.id} divider>
//                                         <ListItemText
//                                             primary={`Transaksi #${transaction.id}`}
//                                             secondary={`Rp ${transaction.amount.toLocaleString()} - ${transaction.date}`}
//                                         />
//                                     </ListItem>
//                                 ))}
//                             </List>
//                         </CardContent>
//                     </Card>
//                 </Grid>
//             </Grid>

//             {/* Quick Actions */}
//             <Card className="shadow-md">
//                 <CardContent>
//                     <Typography variant="h5" className="mb-4">Aksi Cepat</Typography>
//                     <div className="flex flex-wrap gap-4">
//                         <Button variant="contained" color="primary" startIcon={<ShoppingCart />}>
//                             Buat Transaksi
//                         </Button>
//                         <Button variant="outlined" color="primary" startIcon={<Inventory />}>
//                             Tambah Produk
//                         </Button>
//                         <Button variant="outlined" color="secondary" startIcon={<TrendingUp />}>
//                             Lihat Laporan
//                         </Button>
//                     </div>
//                 </CardContent>
//             </Card>
//         </div>
//     )
// }