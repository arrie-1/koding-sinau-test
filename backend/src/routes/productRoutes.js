// backend/src/routes/productRoutes.js
const express = require('express')
const path = require('path')
const multer = require('multer')
const prisma = require('../prisma') // sama seperti di authRoutes

const router = express.Router()

// ====== MULTER CONFIG (upload gambar ke folder uploads/) ======
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', '..', 'uploads')) // ../.. dari /src/routes
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9)
    const ext = path.extname(file.originalname)
    cb(null, unique + ext)
  },
})

const upload = multer({ storage })

// ====== GET /api/products  (ambil semua produk) ======
router.get('/', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.json(products)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Gagal mengambil produk' })
  }
})

// ====== POST /api/products  (tambah produk) ======
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, category, price, description, tag } = req.body

    if (!name || !category || !price || !description) {
      return res.status(400).json({ message: 'Semua field wajib diisi' })
    }

    const priceNumber = parseFloat(price)
    if (Number.isNaN(priceNumber) || priceNumber <= 0) {
      return res.status(400).json({ message: 'Harga tidak valid' })
    }

    let imagePath = null
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`
    }

    const product = await prisma.product.create({
      data: {
        name,
        category,
        price: priceNumber,
        description,
        image: imagePath,
        tag: tag || null,
      },
    })

    res.status(201).json(product)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Gagal menyimpan produk' })
  }
})

/* ====== PUT /api/products/:id  (update produk) ====== */
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'ID tidak valid' })
    }

    const { name, category, price, description, tag } = req.body

    if (!name || !category || !price || !description) {
      return res.status(400).json({ message: 'Semua field wajib diisi' })
    }

    const priceNumber = parseFloat(price)
    if (Number.isNaN(priceNumber) || priceNumber <= 0) {
      return res.status(400).json({ message: 'Harga tidak valid' })
    }

    // data yang mau di-update
    const data = {
      name,
      category,
      price: priceNumber,
      description,
      tag: tag || null,
    }

    // kalau upload gambar baru, update field image
    if (req.file) {
      data.image = `/uploads/${req.file.filename}`
      // kalau mau, di sini bisa sekalian hapus file lama dari folder uploads
    }

    const product = await prisma.product.update({
      where: { id },
      data,
    })

    res.json(product)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Gagal mengupdate produk' })
  }
})

/* ====== DELETE /api/products/:id  (hapus produk) ====== */
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'ID tidak valid' })
    }

    // kalau mau, bisa ambil dulu data untuk hapus file gambarnya:
    // const product = await prisma.product.findUnique({ where: { id } })
    // lalu fs.unlink(...) untuk hapus file di folder uploads

    await prisma.product.delete({
      where: { id },
    })

    // 204 = No Content (frontend kita nggak perlu body apa-apa)
    res.status(204).send()
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Gagal menghapus produk' })
  }
})

module.exports = router


// // backend/src/routes/productRoutes.js
// const express = require('express')
// const path = require('path')
// const multer = require('multer')
// const prisma = require('../prisma') // sama seperti di authRoutes

// const router = express.Router()

// // ====== MULTER CONFIG (upload gambar ke folder uploads/) ======
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, path.join(__dirname, '..', '..', 'uploads')) // ../.. dari /src/routes
//   },
//   filename: (req, file, cb) => {
//     const unique = Date.now() + '-' + Math.round(Math.random() * 1e9)
//     const ext = path.extname(file.originalname)
//     cb(null, unique + ext)
//   },
// })

// const upload = multer({ storage })

// // ====== GET /api/products  (ambil semua produk) ======
// router.get('/', async (req, res) => {
//   try {
//     const products = await prisma.product.findMany({
//       orderBy: { createdAt: 'desc' },
//     })
//     res.json(products)
//   } catch (err) {
//     console.error(err)
//     res.status(500).json({ message: 'Gagal mengambil produk' })
//   }
// })

// // ====== POST /api/products  (tambah produk) ======
// router.post('/', upload.single('image'), async (req, res) => {
//   try {
//     const { name, category, price, description, tag } = req.body

//     if (!name || !category || !price || !description) {
//       return res.status(400).json({ message: 'Semua field wajib diisi' })
//     }

//     const priceNumber = parseFloat(price)
//     if (Number.isNaN(priceNumber) || priceNumber <= 0) {
//       return res.status(400).json({ message: 'Harga tidak valid' })
//     }

//     // field image di Prisma: String? → kita isi path file, kalau ada upload
//     let imagePath = null
//     if (req.file) {
//       imagePath = `/uploads/${req.file.filename}`
//     }

//     const product = await prisma.product.create({
//       data: {
//         name,
//         category,
//         price: priceNumber,
//         description,
//         image: imagePath,
//         tag: tag || null,
//       },
//     })

//     res.status(201).json(product)
//   } catch (err) {
//     console.error(err)
//     res.status(500).json({ message: 'Gagal menyimpan produk' })
//   }
// })

// module.exports = router
