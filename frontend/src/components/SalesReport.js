'use client'

import { useEffect, useState } from 'react'
import {
  Box,
  Button,
  IconButton,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  TablePagination,
} from '@mui/material'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'

const API_BASE = 'http://localhost:4000/api' // samakan dengan Produk.js

const CATEGORY_OPTIONS = ['All', 'Foods', 'Beverages', 'Dessert']
const ORDER_TYPE_OPTIONS = ['All', 'Dine-in', 'Take Away']

export default function SalesReport() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  // filters
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [category, setCategory] = useState('All')
  const [orderType, setOrderType] = useState('All')
  const [search, setSearch] = useState('')

  // pagination
  const [page, setPage] = useState(0)           // zero-based (MUI)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [totalRows, setTotalRows] = useState(0)

  const fetchOrders = async (opts = {}) => {
    setLoading(true)
    try {
      const token =
        typeof window !== 'undefined' ? localStorage.getItem('token') : null

      const params = new URLSearchParams()
      params.set('page', (opts.page ?? page) + 1)               // API 1-based
      params.set('pageSize', opts.rowsPerPage ?? rowsPerPage)

      if (startDate) params.set('startDate', startDate)
      if (endDate) params.set('endDate', endDate)
      if (category && category !== 'All') params.set('category', category)
      if (orderType && orderType !== 'All') params.set('orderType', orderType)
      if (search) params.set('search', search)

      const res = await fetch(`${API_BASE}/orders?` + params.toString(), {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      const json = await res.json()
      if (!res.ok) {
        throw new Error(json.message || 'Gagal load sales report')
      }

      setOrders(json.data || [])
      setTotalRows(json.meta?.total || 0)
    } catch (err) {
      console.error(err)
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  // initial load
  useEffect(() => {
    fetchOrders({ page: 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSearchClick = () => {
    setPage(0)
    fetchOrders({ page: 0 })
  }

  const handleChangePage = (_event, newPage) => {
    setPage(newPage)
    fetchOrders({ page: newPage })
  }

  const handleChangeRowsPerPage = (event) => {
    const value = parseInt(event.target.value, 10)
    setRowsPerPage(value)
    setPage(0)
    fetchOrders({ page: 0, rowsPerPage: value })
  }

  const formatDateTime = (val) => {
    if (!val) return '-'
    const d = new Date(val)
    return d.toLocaleString('id-ID', {
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatCurrency = (num) => {
    if (typeof num !== 'number') return '-'
    return num.toLocaleString('id-ID')
  }

  return (
    <Box sx={{ p: 2, height: '100%', boxSizing: 'border-box' }}>
      {/* Header title + today */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Sales Report
        </Typography>
        <Typography sx={{ fontSize: 12, color: '#9ca3af' }}>
          {new Date().toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Typography>
      </Box>

      {/* Filter bar */}
      <Paper
        sx={{
          p: 2,
          mb: 2,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          alignItems: 'flex-end',
        }}
        elevation={0}
      >
        <Box sx={{ minWidth: 150 }}>
          <Typography sx={{ fontSize: 12, mb: 0.5 }}>Start</Typography>
          <TextField
            type="date"
            size="small"
            fullWidth
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </Box>

        <Box sx={{ minWidth: 150 }}>
          <Typography sx={{ fontSize: 12, mb: 0.5 }}>Finish</Typography>
          <TextField
            type="date"
            size="small"
            fullWidth
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </Box>

        <Box sx={{ minWidth: 150 }}>
          <Typography sx={{ fontSize: 12, mb: 0.5 }}>Category</Typography>
          <TextField
            select
            size="small"
            fullWidth
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box sx={{ minWidth: 150 }}>
          <Typography sx={{ fontSize: 12, mb: 0.5 }}>Order Type</Typography>
          <TextField
            select
            size="small"
            fullWidth
            value={orderType}
            onChange={(e) => setOrderType(e.target.value)}
          >
            {ORDER_TYPE_OPTIONS.map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box sx={{ minWidth: 200 }}>
          <Typography sx={{ fontSize: 12, mb: 0.5 }}>Search</Typography>
          <TextField
            size="small"
            fullWidth
            placeholder="No order / customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>

        <Box sx={{ ml: 'auto' }}>
          <Button
            variant="contained"
            onClick={handleSearchClick}
            disabled={loading}
            sx={{ textTransform: 'none', minWidth: 100 }}
          >
            {loading ? 'Loading...' : 'Search'}
          </Button>
        </Box>
      </Paper>

      {/* Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: '60vh' }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell>No</TableCell>
                <TableCell>No Order</TableCell>
                <TableCell>Order Date</TableCell>
                <TableCell>Order Type</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Customer Name</TableCell>
                <TableCell align="right">Total (Rp)</TableCell>
                <TableCell align="center">Detail</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    {loading ? 'Loading...' : 'No data'}
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((row, idx) => (
                  <TableRow key={row.id} hover>
                    <TableCell>
                      {page * rowsPerPage + idx + 1}
                    </TableCell>
                    <TableCell>{row.orderNumber}</TableCell>
                    <TableCell>{formatDateTime(row.orderDate)}</TableCell>
                    <TableCell>{row.orderType}</TableCell>
                    <TableCell>{row.category}</TableCell>
                    <TableCell>{row.customerName || '-'}</TableCell>
                    <TableCell align="right">
                      {formatCurrency(row.totalAmount)}
                    </TableCell>
                    <TableCell align="center">
                      <IconButton size="small">
                        <OpenInNewOutlinedIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={totalRows}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[10, 20, 50]}
        />
      </Paper>
    </Box>
  )
}
