'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
    ChevronLeft,
    ChevronRight,
    Home,
    ClipboardList,
    Users,
    X
} from 'lucide-react'
import logo from '@/public/logoWhiteText.png'
import { useUser } from '@/context/userContext'

export default function Sidebar({ open, setOpen }: any) {
    
    const [collapsed, setCollapsed] = useState(false)
    const { isAdmin, inGroup } = useUser();

    return (
        <>
            {/* Overlay mobile */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside
                className={`
                    fixed md:relative z-50
                    bg-gray-900 text-gray-100 h-screen flex flex-col
                    transition-all duration-300

                    ${collapsed ? 'w-16' : 'w-64'}

                    ${open ? 'translate-x-0' : '-translate-x-full'}
                    md:translate-x-0
                `}
            >
                {/* Topo */}
                <div className="relative p-4 border-b border-gray-800 flex items-center justify-center">

                    {/* Botão fechar (mobile) */}
                    <button
                        onClick={() => setOpen(false)}
                        className="absolute left-4 md:hidden"
                    >
                        <X size={20} />
                    </button>

                    <Image
                        src={logo}
                        alt="Logo"
                        className={`h-16 w-auto transition-opacity ${collapsed ? 'opacity-0' : 'opacity-100'}`}
                    />

                    {/* Toggle collapse (desktop) */}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="absolute right-4 text-gray-400 hover:text-white hidden md:block"
                    >
                        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                </div>

                {/* Menu */}
                <nav className="flex-1 px-2 py-4 space-y-1">
                    <MenuItem href="/assinaturas" label="Início" icon={<Home size={18} />} collapsed={collapsed} />
                    {(isAdmin || inGroup) && (
                        <>
                            <MenuItem href="/assinaturas/gerenciamento/documentos" label="Documentos" icon={<ClipboardList size={18} />} collapsed={collapsed} />
                            <MenuItem href="/assinaturas/gerenciamento/grupos" label="Grupos" icon={<Users size={18} />} collapsed={collapsed} />
                        </>
                    )}

                </nav>
            </aside>
        </>
    )
}

function MenuItem({ href, label, icon, collapsed }: any) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 rounded-md px-3 py-2
            text-sm hover:bg-gray-800 transition-colors"
        >
            <span className="text-gray-300">{icon}</span>
            {!collapsed && <span>{label}</span>}
        </Link>
    )
}