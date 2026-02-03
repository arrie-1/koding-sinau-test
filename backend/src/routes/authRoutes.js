// src/routes/authRoutes.js
const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const prisma = require('../prisma')

const router = express.Router()

// POST /register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Semua field wajib diisi' })
    }

    const existing = await prisma.user.findFirst({
      where: {
        OR: [{ username }, { email }],
      },
    })

    if (existing) {
      return res
        .status(400)
        .json({ message: 'Username atau email sudah terpakai' })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
      },
    })

    return res.status(201).json({
      message: 'Registrasi berhasil',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Terjadi kesalahan server' })
  }
})

// POST /login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: 'Username dan password wajib diisi' })
    }

    const user = await prisma.user.findUnique({
      where: { username },
    })

    if (!user) {
      return res.status(401).json({ message: 'Username atau password salah' })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return res.status(401).json({ message: 'Username atau password salah' })
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.json({
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Terjadi kesalahan server' })
  }
})

// POST /forgot-password  (step 1: user isi email)
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ message: 'Email wajib diisi' })
    }

    const user = await prisma.user.findUnique({
      where: { email },
    })

    // Biar aman, jangan bocorkan apakah email ada / tidak
    if (!user) {
      return res.json({
        message:
          'Jika email terdaftar, instruksi reset password telah dikirim (dummy).',
      })
    }

    // Di sini idealnya kirim email berisi link reset.
    console.log('Request reset password untuk email:', email)

    res.json({
      message:
        'Jika email terdaftar, instruksi reset password telah dikirim (dummy).',
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Terjadi kesalahan server' })
  }
})

// POST /reset-password  (step 2: set password baru)
router.post('/reset-password', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email dan password baru wajib diisi' })
    }

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return res.status(400).json({ message: 'Email tidak ditemukan' })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    await prisma.user.update({
      where: { email },
      data: { passwordHash },
    })

    res.json({ message: 'Password berhasil direset. Silakan login kembali.' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Terjadi kesalahan server' })
  }
})

module.exports = router

// // src/routes/authRoutes.js
// const express = require('express');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const prisma = require('../prisma');

// const router = express.Router();

// // POST /register
// router.post('/register', async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     if (!username || !email || !password) {
//       return res.status(400).json({ message: 'Semua field wajib diisi' });
//     }

//     const existing = await prisma.user.findFirst({
//       where: {
//         OR: [{ username }, { email }],
//       },
//     });

//     if (existing) {
//       return res
//         .status(400)
//         .json({ message: 'Username atau email sudah terpakai' });
//     }

//     const passwordHash = await bcrypt.hash(password, 10);

//     const user = await prisma.user.create({
//       data: {
//         username,
//         email,
//         passwordHash,
//       },
//     });

//     return res.status(201).json({
//       message: 'Registrasi berhasil',
//       user: {
//         id: user.id,
//         username: user.username,
//         email: user.email,
//       },
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Terjadi kesalahan server' });
//   }
// });

// // POST /login
// router.post('/login', async (req, res) => {
//   try {
//     const { username, password } = req.body;

//     if (!username || !password) {
//       return res.status(400).json({ message: 'Username dan password wajib diisi' });
//     }

//     // cari user by username
//     const user = await prisma.user.findUnique({
//       where: { username },
//     });

//     if (!user) {
//       return res.status(401).json({ message: 'Username atau password salah' });
//     }

//     const valid = await bcrypt.compare(password, user.passwordHash);
//     if (!valid) {
//       return res.status(401).json({ message: 'Username atau password salah' });
//     }

//     // bikin JWT
//     const token = jwt.sign(
//       { userId: user.id, username: user.username },
//       process.env.JWT_SECRET,
//       { expiresIn: '1d' }
//     );

//     res.json({
//       message: 'Login berhasil',
//       token,
//       user: {
//         id: user.id,
//         username: user.username,
//         email: user.email,
//       },
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Terjadi kesalahan server' });
//   }
// });

// // POST /forgot-password (sementara dummy dulu)
// router.post('/forgot-password', async (req, res) => {
//   try {
//     const { email } = req.body;

//     if (!email) {
//       return res.status(400).json({ message: 'Email wajib diisi' });
//     }

//     // nanti di sini logika kirim email reset
//     console.log('Request reset password untuk email:', email);

//     res.json({
//       message: 'Jika email terdaftar, link reset password dikirim',
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Terjadi kesalahan server' });
//   }
// });

// module.exports = router;
