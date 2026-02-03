// backend/src/routes/orderRoutes.js
const express = require('express')
const prisma = require('../prisma')

const router = express.Router()

// GET /api/orders
// query: page, pageSize, startDate, endDate, category, orderType, search
router.get('/', async (req, res) => {
  try {
    let {
      page = '1',
      pageSize = '10',
      startDate,
      endDate,
      category,
      orderType,
      search,
    } = req.query

    const pageNum = Math.max(parseInt(page, 10) || 1, 1)
    const take = Math.max(parseInt(pageSize, 10) || 10, 1)
    const skip = (pageNum - 1) * take

    // bangun filter Prisma
    const where = {}

    // filter tanggal
    if (startDate) {
      where.orderDate = { ...(where.orderDate || {}), gte: new Date(startDate) }
    }
    if (endDate) {
      // tambahin jam 23:59:59 supaya full day
      const end = new Date(endDate)
      end.setHours(23, 59, 59, 999)
      where.orderDate = { ...(where.orderDate || {}), lte: end }
    }

    // filter order type
    if (orderType && orderType !== 'All') {
      where.orderType = orderType
    }

    // filter search (no order / customer)
    if (search) {
      where.OR = [
        { orderNumber: { contains: search, mode: 'insensitive' } },
        { customerName: { contains: search, mode: 'insensitive' } },
      ]
    }

    // filter category berdasarkan product di items
    if (category && category !== 'All') {
      where.items = {
        some: {
          product: {
            category: category,
          },
        },
      }
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { orderDate: 'desc' },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
        skip,
        take,
      }),
      prisma.order.count({ where }),
    ])

    // bentuk data buat frontend SalesReport.js
    const data = orders.map((order) => {
      const totalAmount = order.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      )

      const categories = [
        ...new Set(order.items.map((item) => item.product?.category).filter(Boolean)),
      ]
      const mainCategory =
        categories.length === 1 ? categories[0] : categories.length === 0 ? '-' : 'Mixed'

      return {
        id: order.id,
        orderNumber: order.orderNumber,
        orderDate: order.orderDate,
        orderType: order.orderType,
        customerName: order.customerName,
        totalAmount,
        category: mainCategory,
      }
    })

    res.json({
      data,
      meta: {
        page: pageNum,
        pageSize: take,
        total,
      },
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Gagal mengambil sales report' })
  }
})

module.exports = router
