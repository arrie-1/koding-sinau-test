'use client'

import dynamic from 'next/dynamic'

const ResetPasswordReq = dynamic(
    () => import('../../components/ResetPasswordReq'),
    { ssr: false }
)

export default function ResetPasswordPage() {
    return <ResetPasswordReq />
}
