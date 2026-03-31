'use client'

import { useState } from 'react'
import { User, LogOut, ChevronDown, Menu } from 'lucide-react'
import { useTitle } from '@/context/titleContext'
import { useUser } from '@/context/userContext'
import { useRouter } from 'next/navigation'

export default function Header({ onMenuClick }: any) {
    const { title } = useTitle()
    const { user } = useUser()
    const router = useRouter()
    const [open, setOpen] = useState(false)

    function handleLogout() {
        document.cookie = 'token=; Max-Age=0; path=/'
        document.cookie = 'user=; Max-Age=0; path=/'
        router.push('/login')
    }

    return (
        <header className="h-14 bg-white border-b flex items-center justify-between px-4 md:px-6">

            {/* ESQUERDA */}
            <div className="flex items-center gap-3">

                {/* Botão mobile */}
                <button
                    onClick={onMenuClick}
                    className="md:hidden"
                >
                    <Menu size={22} />
                </button>

                <h1 className="text-base md:text-lg font-semibold text-gray-800">
                    {title}
                </h1>
            </div>

            {/* DIREITA */}
            {user && (
                <div className="relative">
                    <button
                        onClick={() => setOpen(!open)}
                        className="flex items-center gap-2 rounded-md px-2 md:px-3 py-1.5 hover:bg-gray-100"
                    >
                        <User size={18} />
                        <span className="hidden md:block text-sm">
                            Olá, {formatarNome(user.nome)}
                        </span>
                        <ChevronDown size={16} />
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-2 w-40 bg-white border shadow-md rounded-md z-50">
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                            >
                                <LogOut size={16} />
                                Sair
                            </button>
                        </div>
                    )}
                </div>
            )}
        </header>
    )
}

function formatarNome(nomeCompleto: string) {
    const partes = nomeCompleto.trim().split(/\s+/)
    if (partes.length === 1) return capitalizar(partes[0])
    return `${capitalizar(partes[0])} ${capitalizar(partes[partes.length - 1])}`
}

function capitalizar(texto: string) {
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase()
}