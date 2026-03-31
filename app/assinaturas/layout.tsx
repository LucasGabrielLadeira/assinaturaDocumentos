// app/.../layout.tsx  ❗ SEM 'use client'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import ClientLayout from './clientLayout'
export default async function RelatoriosLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const token = (await cookies()).get('token')

    if (!token) {
        redirect('/login')
    }

    return (
        <ClientLayout>
            {children}
        </ClientLayout>
    )
}