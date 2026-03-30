'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import Image from "next/image";
import logo from "@/public/logo.png";
export default function LoginPage() {
    const router = useRouter();
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const [error, setError] = useState('');

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/login`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuario, senha }),
            }
        );

        const data = await res.json();

        if (!res.ok) {
            setError(data.message || 'Erro no login');
            return;
        }

        // salva token em cookie
        document.cookie = `token=${data.token}; path=/`
        document.cookie = `user=${encodeURIComponent(JSON.stringify({
            nome: data.user.nome,
            matricula: data.user.matricula
        }))}; path=/`

        router.push('/assinaturas/');
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <Card className="w-full max-w-md p-8 shadow-lg">
                <form onSubmit={handleLogin} className="space-y-6">

                    {/* Logo */}
                    <div className="flex justify-center">
                        <Image
                            src={logo}
                            alt="Logo"
                            priority
                            className="h-24 w-auto"
                        />
                    </div>

                    {/* Título */}
                    <h1 className="text-center text-2xl font-semibold text-gray-800">
                        Login
                    </h1>

                    {/* Usuário */}
                    <input
                        className="w-full rounded-md border border-gray-300 p-3 text-sm
                   focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        placeholder="Usuário"
                        value={usuario}
                        onChange={e => setUsuario(e.target.value)}
                    />

                    {/* Senha */}
                    <input
                        type="password"
                        className="w-full rounded-md border border-gray-300 p-3 text-sm
                   focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        placeholder="Senha"
                        value={senha}
                        onChange={e => setSenha(e.target.value)}
                    />

                    {/* Erro */}
                    {error && (
                        <p className="text-center text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Botão */}
                    <button
                        type="submit"
                        className="w-full rounded-md bg-blue-600 py-3 text-sm font-medium text-white
                   hover:bg-blue-700 transition-colors
                   focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    >
                        Entrar
                    </button>
                </form>
            </Card>
        </div>
    );
}
