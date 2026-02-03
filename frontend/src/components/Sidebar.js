'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, MenuItem } from '@mui/material'
import {
    Dashboard as DashboardIcon,
    ListAlt as CatalogIcon,
    BarChart as SalesReportIcon,
    Settings as SettingsIcon,
    ShoppingCart as CashierIcon,
    AccountCircle as AccountIcon,
    Logout as LogoutIcon,
} from '@mui/icons-material'

const menuItems = [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { label: 'Catalog', icon: <CatalogIcon />, path: '/dashboard/products' },
    { label: 'Sales Report', icon: <SalesReportIcon />, path: '/dashboard/reports' },
    { label: 'Cashier', icon: <CashierIcon />, path: '/dashboard/cashier' },
    { label: 'Settings', icon: <SettingsIcon />, path: '/dashboard/settings' },
    { label: 'Logout', icon: <LogoutIcon />, path: '/login' },
]

export default function Sidebar() {
    const [expanded, setExpanded] = useState(true) // Sidebar full atau collapsed
    const [activeIndex, setActiveIndex] = useState(0) // Menu aktif
    const [anchorEl, setAnchorEl] = useState(null) // Untuk dropdown menu
    const router = useRouter()
    const currentYear = new Date().getFullYear()

    const handleMenuClick = (event) => {
        setAnchorEl(event.currentTarget)
    }

    const handleMenuClose = () => {
        setAnchorEl(null)
    }

    const handleMyAccount = () => {
        handleMenuClose()
        // Navigasi ke halaman my account (misal /account)
        router.push('/account')
    }

    const handleSettings = () => {
        handleMenuClose()
        // Navigasi ke settings
        router.push('/settings')
    }

    const handleLogout = () => {
        // Hapus token atau state login (misal localStorage)
        localStorage.removeItem('isLoggedIn')
        // Redirect ke login
        router.push('/login')
    }

    return (
        <div
            className={`z-[1200] h-screen top-16 bg-white border-r border-gray-200 flex flex-col text-center ${expanded ? 'w-60' : 'w-20'
                } transition-width duration-300`}
        >
            {/* Header Sidebar */}
            <div
                className="flex items-center justify-between px-4 h-16 border-b border-gray-200 cursor-pointer"
                onClick={() => setExpanded(!expanded)}
                title={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
            >
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                        P
                    </div>
                    {expanded && <span className="text-lg font-semibold">Dashboard Market</span>}
                </div>

                {!expanded && (
                    <div className="text-blue-600 font-bold text-xl ml-2">☰</div> // Icon Hamburger jika collapsed
                )}
                {expanded && (
                    <button
                        aria-label="Collapse sidebar"
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => setExpanded(false)}
                        hidden
                    >
                        ×
                    </button>
                )}
            </div>

            {/* User Account Section */}
            <div className="px-4 py-3 border-b border-gray-200">
                <div
                    className="flex items-center space-x-3 cursor-pointer"
                    onClick={handleMenuClick}
                >
                    <AccountIcon className="text-gray-600" />
                    {expanded && (
                        <div>
                            <p className="text-sm font-medium text-gray-800">Admin User</p>
                            <p className="text-xs text-gray-500">admin@example.com</p>
                        </div>
                    )}
                </div>
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                >
                    <MenuItem onClick={handleMyAccount}>My Account</MenuItem>
                    <MenuItem onClick={handleSettings}>Settings</MenuItem>
                </Menu>
            </div>

            {/* Menu Items */}
            <nav className="flex-1 pt-4">
                {menuItems.map((item, idx) => {
                    const isActive = idx === activeIndex
                    return (
                        <Link
                            href={item.path}
                            key={item.label}
                            className={`flex items-center cursor-pointer py-3 px-4 hover:bg-gray-100 ${isActive ? 'border-r-4 border-blue-600 bg-blue-50' : ''
                                }`}
                            onClick={() => setActiveIndex(idx)}
                            aria-current={isActive ? 'page' : undefined}
                        >
                            <div
                                className={`text-xl shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-400'
                                    }`}
                            >
                                {item.icon}
                            </div>
                            {expanded && (
                                <span
                                    className={`ml-3 text-sm font-medium ${isActive ? 'text-blue-700' : 'text-gray-700'
                                        }`}
                                >
                                    {item.label}
                                </span>
                            )}
                        </Link>
                    )
                })}
            </nav>

            {/* Logout Button */}
            {expanded && (
                <div className="p-4 border-t border-gray-200">
                    {/* <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors w-full"
                        title="Logout"
                    >
                        <LogoutIcon />
                        <span className="text-sm">Logout</span>
                    </button> */}
                </div>
            )}

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 text-center text-gray-500 text-xs">
                &copy; Copyright {currentYear}
            </div>
        </div>
    )
}