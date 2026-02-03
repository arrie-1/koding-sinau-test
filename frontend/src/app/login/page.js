'use client'
import dynamic from 'next/dynamic'

// import client component TANPA SSR
const LoginForm = dynamic(() => import('../../components/LoginForm'), {
  ssr: false,
})

export default function LoginPage() {
  return <LoginForm />
}
