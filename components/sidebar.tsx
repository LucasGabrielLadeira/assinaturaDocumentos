'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
    ChevronLeft,
    ChevronRight,
    Home,
    ClipboardList,
} from 'lucide-react'
import logo from '@/public/logoWhiteText.png'

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false)

    return (
        <aside
            className={`
        bg-gray-900 text-gray-100 h-screen flex flex-col
        transition-all duration-300
        ${collapsed ? 'w-16' : 'w-64'}
      `}
        >
            {/* Topo: Logo + Toggle */}
            <div className="relative p-4 border-b border-gray-800 flex items-center justify-center">
                <Image
                    src={logo}
                    alt="Logo"
                    priority
                    className={`h-16 w-auto transition-opacity duration-300 ${collapsed ? 'opacity-0' : 'opacity-100'
                        }`}
                />

                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute right-4 text-gray-400 hover:text-white"
                >
                    {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            {/* Menu */}
            <nav className="flex-1 px-2 py-4 space-y-1">
                <MenuItem
                    href="/assinaturas"
                    label="Início"
                    icon={<Home size={18} />}
                    collapsed={collapsed}
                />

                <MenuItem
                    href="/assinaturas/gerenciamento/documentos"
                    label="Documentos"
                    icon={<ClipboardList size={18} />}
                    collapsed={collapsed}
                />
            </nav>
        </aside>
    )
}

function MenuItem({
    href,
    label,
    icon,
    collapsed,
}: {
    href: string
    label: string
    icon: React.ReactNode
    collapsed: boolean
}) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 rounded-md px-3 py-2
                 text-sm hover:bg-gray-800 transition-colors"
        >
            <span className="text-gray-300">{icon}</span>

            {!collapsed && (
                <span className="whitespace-nowrap">
                    {label}
                </span>
            )}
        </Link>
    )
}
