const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../prisma'); // pakai helper yang barusan kita buat

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret'

// POST /register
async function register(req, res) {
  try {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Username, email, dan password wajib diisi' })
    }

    // cek user sudah ada atau belum (username / email)
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ username }, { email }],
      },
    })

    if (existingUser) {
      return res.status(409).json({ message: 'Username atau email sudah digunakan' })
    }

    // hash password
    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
      },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
      },
    })

    return res.status(201).json({
      message: 'Registrasi berhasil',
      user,
    })
  } catch (err) {
    console.error('Register error:', err)
    return res.status(500).json({ message: 'Terjadi kesalahan di server' })
  }
}

// POST /login
async function login(req, res) {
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

    const isMatch = await bcrypt.compare(password, user.passwordHash)
    if (!isMatch) {
      return res.status(401).json({ message: 'Username atau password salah' })
    }

    // buat JWT
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      JWT_SECRET,
      { expiresIn: '1d' }
    )

    return res.json({
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    })
  } catch (err) {
    console.error('Login error:', err)
    return res.status(500).json({ message: 'Terjadi kesalahan di server' })
  }
}

// POST /forgot-password
// sementara simple dulu: cek email ada atau tidak, belum kirim email beneran
async function forgotPassword(req, res) {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ message: 'Email wajib diisi' })
    }

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      // biar gak bocorin keberadaan email, kita balas sukses juga
      return res.json({
        message:
          'Jika email terdaftar, instruksi reset password akan dikirim (dummy untuk sekarang).',
      })
    }

    // TODO: nanti kalau mau serius bisa bikin token reset dan kirim email
    return res.json({
      message:
        'Jika email terdaftar, instruksi reset password akan dikirim (dummy untuk sekarang).',
    })
  } catch (err) {
    console.error('Forgot password error:', err)
    return res.status(500).json({ message: 'Terjadi kesalahan di server' })
  }
}

module.exports = {
  register,
  login,
  forgotPassword,
}
