'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Sidebar from '@/components/sidebar'
import { TitleProvider } from '../../context/titleContext'

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <TitleProvider>
            <div className="h-screen flex bg-gray-100 overflow-hidden">

                <Sidebar
                    open={sidebarOpen}
                    setOpen={setSidebarOpen}
                />

                <div className="flex flex-1 flex-col overflow-hidden">
                    <Header onMenuClick={() => setSidebarOpen(true)} />

                    <main className="flex-1 p-4 md:p-6 overflow-y-auto">
                        {children}
                    </main>
                </div>
            </div>
        </TitleProvider>
    )
}