// src/prisma.js
require('dotenv').config()

const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')
const { Pool } = require('pg')

// Pool koneksi ke PostgreSQL pakai DATABASE_URL dari .env
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

// Adapter Prisma <-> pg
const adapter = new PrismaPg(pool)

// PrismaClient pakai adapter
const prisma = new PrismaClient({
  adapter,
})

module.exports = prisma
