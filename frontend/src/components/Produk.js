'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  TextField,
  Typography,
  CircularProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'
import FastfoodIcon from '@mui/icons-material/Fastfood'
import LocalDrinkIcon from '@mui/icons-material/LocalDrink'
import CakeIcon from '@mui/icons-material/Cake'
import RestaurantIcon from '@mui/icons-material/Restaurant'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/DeleteOutline'

const API_BASE = 'http://localhost:4000/api' // sesuaikan kalau beda

const TAB_LIST = [
  { label: 'All Menu', value: 'All', icon: RestaurantIcon },
  { label: 'Foods', value: 'Foods', icon: FastfoodIcon },
  { label: 'Beverages', value: 'Beverages', icon: LocalDrinkIcon },
  { label: 'Dessert', value: 'Dessert', icon: CakeIcon },
]

const CATEGORY_ICONS = {
  Foods: FastfoodIcon,
  Beverages: LocalDrinkIcon,
  Dessert: CakeIcon,
  All: RestaurantIcon,
}

export default function Catalog() {
  const [activeTab, setActiveTab] = useState('All')
  const [menuItems, setMenuItems] = useState([])
  const [loadingList, setLoadingList] = useState(false)
  const [saving, setSaving] = useState(false)

  // produk yang sedang dipilih / di-edit
  const [selectedProduct, setSelectedProduct] = useState(null)

  // form kanan
  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    image: '',
    file: null,
  })

  // dialog delete
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const fileInputRef = useRef(null)

  const isEditing = !!selectedProduct

  // === LOAD DATA PRODUK ===
  useEffect(() => {
    async function fetchProducts() {
      setLoadingList(true)
      try {
        const token =
          typeof window !== 'undefined' ? localStorage.getItem('token') : null

        const res = await fetch(`${API_BASE}/products`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })

        const data = await res.json()
        setMenuItems(data)
      } catch (error) {
        console.error(error)
        alert('Gagal load data produk')
      } finally {
        setLoadingList(false)
      }
    }

    fetchProducts()
  }, [])

  // === FILTER PRODUK BERDASARKAN TAB ===
  const filteredItems = useMemo(() => {
    if (activeTab === 'All') return menuItems
    return menuItems.filter((item) => item.category === activeTab)
  }, [menuItems, activeTab])

  // === FORM HANDLER ===
  const handleFormChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setForm((f) => ({
        ...f,
        image: URL.createObjectURL(file),
        file,
      }))
    }
  }

  const resetForm = () => {
    setSelectedProduct(null)
    setForm({
      name: '',
      category: '',
      price: '',
      description: '',
      image: '',
      file: null,
    })
  }

  // === KLIK KARTU: tampilkan di kanan & masuk mode edit ===
  const handleCardClick = (item) => {
    setSelectedProduct(item)
    setForm({
      name: item.name || '',
      category: item.category || '',
      price: item.price?.toString() || '',
      description: item.description || '',
      image: item.image ? `http://localhost:4000${item.image}` : '',
      file: null,
    })
  }

  // === DELETE: buka dialog ===
  const handleOpenDeleteDialog = () => {
    if (!selectedProduct) return
    setDeleteDialogOpen(true)
  }

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false)
  }

  const handleConfirmDelete = async () => {
    if (!selectedProduct) return
    try {
      const token =
        typeof window !== 'undefined' ? localStorage.getItem('token') : null

      const res = await fetch(
        `${API_BASE}/products/${selectedProduct.id}`,
        {
          method: 'DELETE',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      )

      if (!res.ok) {
        let msg = 'Gagal menghapus produk'
        try {
          const errData = await res.json()
          if (errData?.message) msg = errData.message
        } catch {}
        throw new Error(msg)
      }

      setMenuItems((prev) =>
        prev.filter((p) => p.id !== selectedProduct.id)
      )
      resetForm()
      setDeleteDialogOpen(false)
      alert('Produk berhasil dihapus!')
    } catch (err) {
      console.error(err)
      alert(err.message)
    }
  }

  // === SAVE (CREATE / UPDATE) ===
  const handleSave = async () => {
    if (!form.name || !form.category || !form.price || !form.description) {
      alert('Harap isi semua field')
      return
    }

    if (isNaN(form.price) || Number(form.price) <= 0) {
      alert('Harga harus berupa angka positif')
      return
    }

    setSaving(true)

    try {
      const formData = new FormData()
      formData.append('name', form.name)
      formData.append('category', form.category)
      formData.append('price', form.price)
      formData.append('description', form.description)
      if (form.file) formData.append('image', form.file)

      const token =
        typeof window !== 'undefined' ? localStorage.getItem('token') : null

      const url = selectedProduct
        ? `${API_BASE}/products/${selectedProduct.id}`
        : `${API_BASE}/products`
      const method = selectedProduct ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      })

      if (!res.ok) {
        let msg = selectedProduct
          ? 'Gagal mengupdate produk'
          : 'Gagal menyimpan produk'
        try {
          const errData = await res.json()
          if (errData?.message) msg = errData.message
        } catch {}
        throw new Error(msg)
      }

      const product = await res.json()

      if (selectedProduct) {
        // update list
        setMenuItems((prev) =>
          prev.map((p) => (p.id === product.id ? product : p))
        )
        // tetap dalam mode edit, update data form
        setSelectedProduct(product)
        setForm((f) => ({
          ...f,
          image: product.image
            ? `http://localhost:4000${product.image}`
            : f.image,
          file: null,
        }))
      } else {
        // create baru
        setMenuItems((prev) => [product, ...prev])
        resetForm()
      }

      alert(selectedProduct ? 'Produk berhasil diupdate!' : 'Produk berhasil disimpan!')
    } catch (err) {
      console.error(err)
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100%',
        minHeight: '100vh',
        p: 3,
        bgcolor: '#f1f5f9',
        boxSizing: 'border-box',
        gap: 2,
      }}
    >
      {/* KOLOM KIRI: HEADER + GRID PRODUK */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          mr: 1,
        }}
      >
        {/* HEADER: List Menu + Total + Tabs */}
        <Box sx={{ width: '100%', mb: 2 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              mb: 1,
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              List Menu
            </Typography>
            <Typography
              sx={{
                fontSize: 12,
                color: '#9ca3af',
                whiteSpace: 'nowrap',
                textAlign: 'right',
              }}
            >
              Total <strong>{filteredItems.length}</strong> Menu
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, maxWidth: 520 }}>
            {TAB_LIST.map(({ label, value, icon: Icon }) => {
              const selected = value === activeTab
              return (
                <Button
                  key={value}
                  variant={selected ? 'contained' : 'outlined'}
                  startIcon={<Icon sx={{ fontSize: 18 }} />}
                  onClick={() => setActiveTab(value)}
                  sx={{
                    borderRadius: 2.5,
                    fontWeight: selected ? 'bold' : 'normal',
                    bgcolor: selected ? '#2563eb' : '#ffffff',
                    color: selected ? '#ffffff' : '#64748b',
                    borderColor: selected ? '#2563eb' : '#e2e8f0',
                    textTransform: 'none',
                    px: 3,
                    py: 1,
                    minWidth: 120,
                    fontSize: 10,
                    '&:hover': {
                      bgcolor: selected ? '#1d4ed8' : '#f8fafc',
                      borderColor: selected ? '#1d4ed8' : '#cbd5e1',
                    },
                  }}
                >
                  {label}
                </Button>
              )
            })}
          </Box>
        </Box>

        {/* GRID PRODUK 4 KOLOM */}
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {loadingList ? (
            <CircularProgress sx={{ mt: 4, mx: 'auto', display: 'block' }} />
          ) : (
            <Grid container spacing={1.2}>
              {filteredItems.length === 0 ? (
                <Grid item xs={12}>
                  <Typography sx={{ mt: 3, ml: 1 }} color="text.secondary">
                    No menu found
                  </Typography>
                </Grid>
              ) : (
                filteredItems.map((item) => {
                  const Icon =
                    CATEGORY_ICONS[item.category] || RestaurantIcon
                  return (
                    <Grid
                      key={item.id}
                      item
                      xs={6}
                      sm={4}
                      md={3}
                      lg={3}
                    >
                      <Card
                        onClick={() => handleCardClick(item)}
                        sx={{
                          borderRadius: 2,
                          cursor: 'pointer',
                          maxWidth: 220,
                          mx: 'auto',
                          height: 240,
                          width: 180,
                          display: 'flex',
                          flexDirection: 'column',
                          position: 'relative',
                          boxShadow: '0 1px 4px rgba(15,23,42,0.12)',
                          bgcolor: 'white',
                          border:
                            selectedProduct?.id === item.id
                              ? '2px solid #2563eb'
                              : 'transparent',
                        }}
                        elevation={0}
                      >
                        <Box sx={{ position: 'relative' }}>
                          <CardMedia
                            component="img"
                            alt={item.name}
                            image={
                              item.image
                                ? `http://localhost:4000${item.image}`
                                : `http://via.placeholder.com/400x300?text=No+Image`
                            }
                            sx={{
                              height: 120,
                              borderTopLeftRadius: 8,
                              borderTopRightRadius: 8,
                              objectFit: 'cover',
                            }}
                          />
                          <Chip
                            label={item.tag || item.category}
                            size="small"
                            color="primary"
                            icon={<Icon sx={{ fontSize: 14 }} />}
                            sx={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              fontSize: 10,
                              fontWeight: 'bold',
                            }}
                          />
                        </Box>

                        <CardContent sx={{ p: 1.2, pb: 4 }}>
                          <Typography
                            variant="subtitle2"
                            fontWeight="bold"
                            noWrap
                            title={item.name}
                            sx={{ fontSize: 13 }}
                          >
                            {item.name}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              fontSize: 10,
                              mt: 0.3,
                            }}
                          >
                            {item.description}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="primary"
                            fontWeight="bold"
                            sx={{ mt: 0.5, fontSize: 12 }}
                          >
                            Rp {item.price.toLocaleString()}{' '}
                            <Typography
                              component="span"
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: 9 }}
                            >
                              /portion
                            </Typography>
                          </Typography>
                        </CardContent>

                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: 6,
                            right: 6,
                            display: 'flex',
                            gap: 0.5,
                          }}
                        >
                          <IconButton size="small" sx={{ color: '#2563eb' }}>
                            <OpenInNewOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Card>
                    </Grid>
                  )
                })
              )}
            </Grid>
          )}
        </Box>
      </Box>

      {/* PANEL KANAN: ADD / EDIT MENU */}
      <Box
        sx={{
          width: 280,
          bgcolor: 'white',
          borderRadius: 2,
          boxShadow: '0 1px 5px rgba(15,23,42,0.15)',
          p: 2,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header kanan: title + ikon edit/delete */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {isEditing ? 'Edit Menu' : 'Add Menu'}
            </Typography>
            {isEditing && (
              <Typography
                variant="caption"
                sx={{ color: '#6b7280' }}
              >
                {selectedProduct?.name}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
            {/* tombol reset ke mode tambah */}
            {!isEditing ? null : (
              <Button
                size="small"
                color="inherit"
                onClick={resetForm}
                sx={{ textTransform: 'none', fontSize: 11 }}
              >
                New
              </Button>
            )}

            {/* ikon pensil & tempat sampah - hanya muncul jika sedang edit */}
            {isEditing && (
              <>
                <IconButton size="small" sx={{ color: '#16a34a' }}>
                  {/* purely sebagai penanda edit, logika edit sudah aktif */}
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  sx={{ color: '#dc2626' }}
                  onClick={handleOpenDeleteDialog}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </>
            )}
          </Box>
        </Box>

        {/* Area upload gambar */}
        <Box
          sx={{
            flex: 1,
            border: '2px dashed #c4d4ff',
            borderRadius: 3,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#7a7eaa',
            fontSize: 13,
            fontStyle: 'italic',
            userSelect: 'none',
            textAlign: 'center',
            cursor: 'pointer',
            mb: 2,
          }}
          onClick={() => fileInputRef.current?.click()}
        >
          {form.image ? (
            <img
              src={form.image}
              alt="Preview"
              style={{
                maxWidth: '100%',
                maxHeight: 140,
                borderRadius: 8,
                objectFit: 'cover',
              }}
            />
          ) : (
            <>
              Drag and Drop your file here or
              <br />
              Choose File
            </>
          )}
          <input
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            ref={fileInputRef}
            onChange={handleFileChange}
          />
        </Box>

        <TextField
          label="Name"
          name="name"
          size="small"
          fullWidth
          margin="dense"
          value={form.name}
          onChange={handleFormChange}
        />

        <FormControl fullWidth size="small" margin="dense">
          <InputLabel>Category</InputLabel>
          <Select
            label="Category"
            name="category"
            value={form.category}
            onChange={handleFormChange}
          >
            <MenuItem value="Foods">Foods</MenuItem>
            <MenuItem value="Beverages">Beverages</MenuItem>
            <MenuItem value="Dessert">Dessert</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Price"
          name="price"
          size="small"
          fullWidth
          margin="dense"
          type="number"
          value={form.price}
          onChange={handleFormChange}
        />

        <TextField
          label="Description"
          name="description"
          size="small"
          fullWidth
          multiline
          rows={3}
          margin="dense"
          value={form.description}
          onChange={handleFormChange}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 1.5, py: 1.2 }}
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save'}
        </Button>
      </Box>

      {/* DIALOG KONFIRMASI DELETE */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleCloseDeleteDialog}
      >
        <DialogTitle>Delete menu?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Yakin mau menghapus menu{' '}
            <strong>{selectedProduct?.name}</strong>? Aksi ini tidak dapat
            dibatalkan.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog}>Cancel</Button>
          <Button color="error" onClick={handleConfirmDelete}>
            Delete  
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}


// 'use client'

// import { useState, useMemo, useRef, useEffect } from 'react'
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   CardMedia,
//   Chip,
//   Grid,
//   MenuItem,
//   Select,
//   FormControl,
//   InputLabel,
//   TextField,
//   Typography,
//   CircularProgress,
//   IconButton,
// } from '@mui/material'
// import AddIcon from '@mui/icons-material/Add'
// import FastfoodIcon from '@mui/icons-material/Fastfood'
// import LocalDrinkIcon from '@mui/icons-material/LocalDrink'
// import CakeIcon from '@mui/icons-material/Cake'
// import RestaurantIcon from '@mui/icons-material/Restaurant'
// import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'

// const API_BASE = 'http://localhost:4000/api' // sesuaikan dengan backend kamu

// const TAB_LIST = [
//   { label: 'All Menu', value: 'All', icon: RestaurantIcon },
//   { label: 'Foods', value: 'Foods', icon: FastfoodIcon },
//   { label: 'Beverages', value: 'Beverages', icon: LocalDrinkIcon },
//   { label: 'Dessert', value: 'Dessert', icon: CakeIcon },
// ]

// const CATEGORY_ICONS = {
//   Foods: FastfoodIcon,
//   Beverages: LocalDrinkIcon,
//   Dessert: CakeIcon,
//   All: RestaurantIcon,
// }

// const INITIAL_FORM = {
//   name: '',
//   category: '',
//   price: '',
//   description: '',
//   image: '',
//   file: null,
// }

// export default function Catalog() {
//   const [activeTab, setActiveTab] = useState('All')
//   const [menuItems, setMenuItems] = useState([])
//   const [loadingList, setLoadingList] = useState(false)
//   const [saving, setSaving] = useState(false)

//   const [form, setForm] = useState(INITIAL_FORM)

//   // produk yang sedang dipilih (mode edit)
//   const [selectedProduct, setSelectedProduct] = useState(null)
//   const isEditMode = !!selectedProduct

//   const fileInputRef = useRef(null)

//   // === LOAD DATA PRODUK ===
//   useEffect(() => {
//     async function fetchProducts() {
//       setLoadingList(true)
//       try {
//         const token =
//           typeof window !== 'undefined' ? localStorage.getItem('token') : null

//         const res = await fetch(`${API_BASE}/products`, {
//           headers: token ? { Authorization: `Bearer ${token}` } : {},
//         })

//         const data = await res.json()
//         setMenuItems(data)
//       } catch (error) {
//         console.error(error)
//         alert('Gagal load data produk')
//       } finally {
//         setLoadingList(false)
//       }
//     }

//     fetchProducts()
//   }, [])

//   // === FILTER PRODUK BERDASARKAN TAB ===
//   const filteredItems = useMemo(() => {
//     if (activeTab === 'All') return menuItems
//     return menuItems.filter((item) => item.category === activeTab)
//   }, [menuItems, activeTab])

//   // === RESET FORM KE MODE ADD ===
//   const resetForm = () => {
//     setSelectedProduct(null)
//     setForm(INITIAL_FORM)
//   }

//   // === HANDLER FORM ===
//   const handleFormChange = (e) => {
//     const { name, value } = e.target
//     setForm((f) => ({ ...f, [name]: value }))
//   }

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0]
//     if (file) {
//       setForm((f) => ({
//         ...f,
//         image: URL.createObjectURL(file),
//         file,
//       }))
//     }
//   }

//   // === KALAU KARTU DIKLIK: MASUKKAN KE FORM (MODE EDIT) ===
//   const handleCardClick = (item) => {
//     setSelectedProduct(item)
//     setForm({
//       name: item.name || '',
//       category: item.category || '',
//       price: item.price != null ? String(item.price) : '',
//       description: item.description || '',
//       image: item.image ? `http://localhost:4000${item.image}` : '',
//       file: null, // file baru kalau user upload lagi
//     })
//   }

//   // === SIMPAN (ADD / EDIT) ===
//   const handleSave = async () => {
//     if (!form.name || !form.category || !form.price || !form.description) {
//       alert('Harap isi semua field')
//       return
//     }

//     if (isNaN(form.price) || Number(form.price) <= 0) {
//       alert('Harga harus berupa angka positif')
//       return
//     }

//     setSaving(true)

//     try {
//       const formData = new FormData()
//       formData.append('name', form.name)
//       formData.append('category', form.category)
//       formData.append('price', form.price)
//       formData.append('description', form.description)
//       if (form.file) formData.append('image', form.file)

//       const token =
//         typeof window !== 'undefined' ? localStorage.getItem('token') : null

//       let url = `${API_BASE}/products`
//       let method = 'POST'

//       // kalau sedang edit → pakai PUT /products/:id
//       if (isEditMode && selectedProduct?.id) {
//         url = `${API_BASE}/products/${selectedProduct.id}`
//         method = 'PUT'
//       }

//       const res = await fetch(url, {
//         method,
//         headers: token ? { Authorization: `Bearer ${token}` } : {},
//         body: formData,
//       })

//       if (!res.ok) {
//         let errorMsg = 'Gagal menyimpan produk'
//         try {
//           const errorData = await res.json()
//           if (errorData?.message) errorMsg = errorData.message
//         } catch (_) {}
//         throw new Error(errorMsg)
//       }

//       const savedProduct = await res.json()

//       if (isEditMode) {
//         // update list lokal
//         setMenuItems((prev) =>
//           prev.map((p) => (p.id === savedProduct.id ? savedProduct : p)),
//         )
//         setSelectedProduct(savedProduct)
//         setForm((f) => ({
//           ...f,
//           image: savedProduct.image
//             ? `http://localhost:4000${savedProduct.image}`
//             : f.image,
//           file: null,
//         }))
//       } else {
//         // mode tambah
//         setMenuItems((prev) => [savedProduct, ...prev])
//         resetForm()
//       }

//       alert('Produk berhasil disimpan!')
//     } catch (error) {
//       console.error(error)
//       alert(error.message)
//     } finally {
//       setSaving(false)
//     }
//   }

//   // === DELETE PRODUK ===
//   const handleDelete = async () => {
//     if (!selectedProduct) return
//     const ok = confirm(`Hapus menu "${selectedProduct.name}" ?`)
//     if (!ok) return

//     try {
//       const token =
//         typeof window !== 'undefined' ? localStorage.getItem('token') : null

//       const res = await fetch(
//         `${API_BASE}/products/${selectedProduct.id}`,
//         {
//           method: 'DELETE',
//           headers: token ? { Authorization: `Bearer ${token}` } : {},
//         },
//       )

//       if (!res.ok) {
//         let errorMsg = 'Gagal menghapus produk'
//         try {
//           const errorData = await res.json()
//           if (errorData?.message) errorMsg = errorData.message
//         } catch (_) {}
//         throw new Error(errorMsg)
//       }

//       setMenuItems((prev) =>
//         prev.filter((item) => item.id !== selectedProduct.id),
//       )
//       resetForm()
//       alert('Produk berhasil dihapus!')
//     } catch (err) {
//       console.error(err)
//       alert(err.message)
//     }
//   }

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         height: '100%',
//         minHeight: '100vh',
//         p: 3,
//         bgcolor: '#f1f5f9',
//         boxSizing: 'border-box',
//         gap: 2,
//       }}
//     >
//       {/* KOLOM KIRI: HEADER + GRID PRODUK */}
//       <Box
//         sx={{
//           flex: 1,
//           display: 'flex',
//           flexDirection: 'column',
//           mr: 1,
//         }}
//       >
//         {/* HEADER: List Menu + Tabs + Total */}
//         <Box
//           sx={{
//             width: '100%',
//             mb: 2,
//           }}
//         >
//           <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
//             <Typography
//               variant="h6"
//               fontWeight="bold"
//               sx={{ mr: 2, whiteSpace: 'nowrap' }}
//             >
//               List Menu
//             </Typography>
//             <Typography
//               sx={{
//                 ml: 'auto',
//                 fontSize: 12,
//                 color: '#9ca3af',
//                 whiteSpace: 'nowrap',
//                 textAlign: 'right',
//               }}
//             >
//               Total <strong>{filteredItems.length}</strong> Menu
//             </Typography>
//           </Box>

//           {/* Tabs */}
//           <Box
//             sx={{
//               display: 'flex',
//               gap: 1,
//               maxWidth: 520,
//             }}
//           >
//             {TAB_LIST.map(({ label, value, icon: Icon }) => {
//               const selected = value === activeTab
//               return (
//                 <Button
//                   key={value}
//                   variant={selected ? 'contained' : 'outlined'}
//                   startIcon={<Icon sx={{ fontSize: 18 }} />}
//                   onClick={() => setActiveTab(value)}
//                   sx={{
//                     borderRadius: 2.5,
//                     fontWeight: selected ? 'bold' : 'normal',
//                     bgcolor: selected ? '#2563eb' : '#ffffff',
//                     color: selected ? '#ffffff' : '#64748b',
//                     borderColor: selected ? '#2563eb' : '#e2e8f0',
//                     textTransform: 'none',
//                     px: 3,
//                     py: 1,
//                     minWidth: 120,
//                     fontSize: 10,
//                     '&:hover': {
//                       bgcolor: selected ? '#1d4ed8' : '#f8fafc',
//                       borderColor: selected ? '#1d4ed8' : '#cbd5e1',
//                     },
//                   }}
//                 >
//                   {label}
//                 </Button>
//               )
//             })}
//           </Box>
//         </Box>

//         {/* GRID PRODUK 4 KOLOM */}
//         <Box sx={{ flex: 1, overflowY: 'auto' }}>
//           {loadingList ? (
//             <CircularProgress sx={{ mt: 4, mx: 'auto', display: 'block' }} />
//           ) : (
//             <Grid container spacing={1.2}>
//               {filteredItems.length === 0 ? (
//                 <Grid item xs={12}>
//                   <Typography sx={{ mt: 3, ml: 1 }} color="text.secondary">
//                     No menu found
//                   </Typography>
//                 </Grid>
//               ) : (
//                 filteredItems.map((item) => {
//                   const Icon =
//                     CATEGORY_ICONS[item.category] || RestaurantIcon
//                   const isSelected = selectedProduct?.id === item.id

//                   return (
//                     <Grid
//                       key={item.id}
//                       item
//                       xs={6}
//                       sm={4}
//                       md={3}
//                       lg={3}
//                     >
//                       <Card
//                         onClick={() => handleCardClick(item)}
//                         sx={{
//                           borderRadius: 2,
//                           cursor: 'pointer',
//                           maxWidth: 220,
//                           mx: 'auto',
//                           height: 240,
//                           width: 180,
//                           display: 'flex',
//                           flexDirection: 'column',
//                           position: 'relative',
//                           boxShadow: isSelected
//                             ? '0 0 0 2px #2563eb'
//                             : '0 1px 4px rgba(15,23,42,0.12)',
//                           bgcolor: 'white',
//                           transition: 'box-shadow 0.15s, transform 0.1s',
//                           '&:hover': {
//                             transform: 'translateY(-2px)',
//                           },
//                         }}
//                         elevation={0}
//                       >
//                         <Box sx={{ position: 'relative' }}>
//                           <CardMedia
//                             component="img"
//                             alt={item.name}
//                             image={
//                               item.image
//                                 ? `http://localhost:4000${item.image}`
//                                 : `http://via.placeholder.com/400x300?text=No+Image`
//                             }
//                             sx={{
//                               height: 120,
//                               borderTopLeftRadius: 8,
//                               borderTopRightRadius: 8,
//                               objectFit: 'cover',
//                             }}
//                           />
//                           <Chip
//                             label={item.tag || item.category}
//                             size="small"
//                             color="primary"
//                             icon={<Icon sx={{ fontSize: 14 }} />}
//                             sx={{
//                               position: 'absolute',
//                               top: 8,
//                               right: 8,
//                               fontSize: 10,
//                               fontWeight: 'bold',
//                             }}
//                           />
//                         </Box>

//                         <CardContent sx={{ p: 1.2 }}>
//                           <Typography
//                             variant="subtitle2"
//                             fontWeight="bold"
//                             noWrap
//                             title={item.name}
//                             sx={{ fontSize: 13 }}
//                           >
//                             {item.name}
//                           </Typography>
//                           <Typography
//                             variant="caption"
//                             color="text.secondary"
//                             sx={{
//                               display: '-webkit-box',
//                               WebkitLineClamp: 2,
//                               WebkitBoxOrient: 'vertical',
//                               overflow: 'hidden',
//                               fontSize: 10,
//                               mt: 0.3,
//                             }}
//                           >
//                             {item.description}
//                           </Typography>
//                           <Typography
//                             variant="body2"
//                             color="primary"
//                             fontWeight="bold"
//                             sx={{ mt: 0.5, fontSize: 12 }}
//                           >
//                             Rp {item.price.toLocaleString()}{' '}
//                             <Typography
//                               component="span"
//                               variant="caption"
//                               color="text.secondary"
//                               sx={{ fontSize: 9 }}
//                             >
//                               /portion
//                             </Typography>
//                           </Typography>
//                         </CardContent>

//                         <IconButton
//                           aria-label="details"
//                           size="small"
//                           sx={{
//                             position: 'absolute',
//                             bottom: 8,
//                             right: 8,
//                             color: '#2563eb',
//                           }}
//                         >
//                           <OpenInNewOutlinedIcon fontSize="small" />
//                         </IconButton>
//                       </Card>
//                     </Grid>
//                   )
//                 })
//               )}
//             </Grid>
//           )}
//         </Box>
//       </Box>

//       {/* PANEL KANAN: ADD / EDIT MENU */}
//       <Box
//         sx={{
//           width: 280,
//           bgcolor: 'white',
//           borderRadius: 2,
//           boxShadow: '0 1px 5px rgba(15,23,42,0.15)',
//           p: 2,
//           display: 'flex',
//           flexDirection: 'column',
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
//           <Typography variant="subtitle1" fontWeight="bold">
//             {isEditMode ? 'Edit Menu' : 'Add Menu'}
//           </Typography>

//           <Button
//             variant="contained"
//             size="small"
//             sx={{ minWidth: 32, fontWeight: 'bold' }}
//             onClick={() => {
//               resetForm()
//               fileInputRef.current?.click()
//             }}
//           >
//             <AddIcon fontSize="small" />
//           </Button>
//         </Box>

//         <Box
//           sx={{
//             flex: 1,
//             border: '2px dashed #c4d4ff',
//             borderRadius: 3,
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             color: '#7a7eaa',
//             fontSize: 13,
//             fontStyle: 'italic',
//             userSelect: 'none',
//             textAlign: 'center',
//             cursor: 'pointer',
//             mb: 2,
//           }}
//           onClick={() => fileInputRef.current?.click()}
//         >
//           {form.image ? (
//             <img
//               src={form.image}
//               alt="Preview"
//               style={{
//                 maxWidth: '100%',
//                 maxHeight: 140,
//                 borderRadius: 8,
//                 objectFit: 'cover',
//               }}
//             />
//           ) : (
//             <>
//               Drag and Drop your file here or
//               <br />
//               Choose File
//             </>
//           )}
//           <input
//             type="file"
//             accept="image/*"
//             style={{ display: 'none' }}
//             ref={fileInputRef}
//             onChange={handleFileChange}
//           />
//         </Box>

//         <TextField
//           label="Name"
//           name="name"
//           size="small"
//           fullWidth
//           margin="dense"
//           value={form.name}
//           onChange={handleFormChange}
//         />

//         <FormControl fullWidth size="small" margin="dense">
//           <InputLabel>Category</InputLabel>
//           <Select
//             label="Category"
//             name="category"
//             value={form.category}
//             onChange={handleFormChange}
//           >
//             <MenuItem value="Foods">Foods</MenuItem>
//             <MenuItem value="Beverages">Beverages</MenuItem>
//             <MenuItem value="Dessert">Dessert</MenuItem>
//           </Select>
//         </FormControl>

//         <TextField
//           label="Price"
//           name="price"
//           size="small"
//           fullWidth
//           margin="dense"
//           type="number"
//           value={form.price}
//           onChange={handleFormChange}
//         />

//         <TextField
//           label="Description"
//           name="description"
//           size="small"
//           fullWidth
//           multiline
//           rows={3}
//           margin="dense"
//           value={form.description}
//           onChange={handleFormChange}
//         />

//         <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
//           <Button
//             variant="contained"
//             fullWidth
//             sx={{ py: 1.2 }}
//             onClick={handleSave}
//             disabled={saving}
//           >
//             {saving ? 'Saving...' : isEditMode ? 'Update' : 'Save'}
//           </Button>

//           {isEditMode && (
//             <Button
//               variant="outlined"
//               color="error"
//               sx={{ py: 1.2, whiteSpace: 'nowrap' }}
//               onClick={handleDelete}
//             >
//               Delete
//             </Button>
//           )}
//         </Box>
//       </Box>
//     </Box>
//   )
// }


