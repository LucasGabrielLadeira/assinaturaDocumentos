'use client'

import { useState } from 'react'
import { User, LogOut, ChevronDown } from 'lucide-react'
import { useTitle } from '@/context/titleContext'
import { useUser } from '@/context/userContext'
import { useRouter } from 'next/navigation'

export default function Header() {
    const { title } = useTitle()
    const { user } = useUser()
    const router = useRouter()
    const [open, setOpen] = useState(false)

    function handleLogout() {
        // remove cookies
        document.cookie = 'token=; Max-Age=0; path=/'
        document.cookie = 'user=; Max-Age=0; path=/'

        router.push('/login')
    }

    return (
        <header className="h-14 bg-white border-b flex items-center justify-between px-6">
            <h1 className="text-lg font-semibold text-gray-800">
                {title}
            </h1>

            {user && (
                <div className="relative">
                    {/* Botão do usuário */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="flex items-center gap-2 rounded-md px-3 py-1.5
                       hover:bg-gray-100 transition"
                    >
                        <User size={18} className="text-gray-600" />

                        <span className="text-sm text-gray-700">
                            Olá, {formatarNome(user.nome)}
                        </span>

                        <ChevronDown size={16} className="text-gray-500" />
                    </button>

                    {/* Dropdown */}
                    {open && (
                        <div className="absolute right-0 mt-2 w-40 rounded-md bg-white
                            border shadow-md overflow-hidden z-50">
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-2 px-4 py-2
                           text-sm text-red-600 hover:bg-gray-100"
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

/* utils */
function formatarNome(nomeCompleto: string) {
    const partes = nomeCompleto.trim().split(/\s+/)

    if (partes.length === 1) {
        return capitalizar(partes[0])
    }

    return `${capitalizar(partes[0])} ${capitalizar(partes[partes.length - 1])}`
}

function capitalizar(texto: string) {
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase()
}
