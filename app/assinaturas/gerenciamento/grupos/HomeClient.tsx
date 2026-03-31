'use client'

import { DataTable } from '@/components/data-table'
import { useTitle } from '@/context/titleContext'
import { columns } from './columns'
import { useEffect } from 'react';

type Grupo = {
    id: number
    nome: string
    status: "ATIVO" | "INATIVO",
    created_at: string,
    updated_at: string,
}

type HomeClientProps = {
    grupos: Grupo[]
}

export default function HomeClient({ grupos }: HomeClientProps) {
    const { setTitle } = useTitle();
    useEffect(() => {
        setTitle('Grupos')
    }, [setTitle])
    return (
        <div className="p-4">
            <DataTable columns={columns} data={grupos} />
        </div>
    )
}