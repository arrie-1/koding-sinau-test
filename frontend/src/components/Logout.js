
'use client'

import { Logout } from '@mui/icons-material'
import { useRouter } from 'next/navigation'
import LogoutIcon from '@mui/icons-material/Logout'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/useAuth'

export default function LogoutButton() {
  const router = useRouter()
  const logout = useAuth((state) => state.logout)
  const [isVisible, setIsVisible] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    // panggil sekali waktu mount
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleLogout = () => {
    logout()
    // hapus token dari LocalStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
    }

    router.push('/login')
  }

  if (!isVisible) return null

  return (
    <button
      onClick={handleLogout}
      className="
        fixed
        top-4
        right-6
        z-50
        flex items-center gap-2
        bg-white
        px-4 py-2
        rounded-lg
        shadow-md
        text-gray-700
        hover:text-red-600
        hover:shadow-lg
        transition
        cursor-pointer
      "
    >
      <Logout fontSize="small" />
      <span className="text-sm font-medium">Logout</span>
    </button>
  )
}
