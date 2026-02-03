// src/index.js
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const path = require('path')
const productRoutes = require('./routes/productRoutes')

// router auth
const authRoutes = require('./routes/authRoutes')
const orderRoutes = require('./routes/orderRoutes')

const app = express()



app.use(
  cors({
    origin: 'http://localhost:7000', // alamat Next.js-mu
    credentials: true,
  })
)

app.use(express.json())

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))

app.use('/api/products', productRoutes)

app.use('/api/orders', orderRoutes)



// cek server hidup
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// pakai routes auth
// Jadi endpoint-nya:
// POST http://localhost:4000/login
// POST http://localhost:4000/register
// POST http://localhost:4000/forgot-password
app.use('/', authRoutes)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`)
})
