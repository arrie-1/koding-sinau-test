'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../lib/useAuth'

export default function RequireAuth({ children }) {
    const { user } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!user) {
            router.replace('/login')
        }
    }, [user, router])


    if (!user) {
        return null
    }

    return children
}