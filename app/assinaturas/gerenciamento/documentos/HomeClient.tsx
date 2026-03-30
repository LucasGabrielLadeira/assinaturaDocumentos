'use client'

import { DataTable } from '@/components/data-table'
import { useTitle } from '@/context/titleContext'
import { columns } from './columns'
import { useEffect } from 'react';

export default function HomeClient({ documentos }) {
    const { setTitle } = useTitle();
    useEffect(() => {
        setTitle('Documentos')
    }, [setTitle])
    return (
        <div className="p-4">
            <DataTable columns={columns} data={documentos} />
        </div>
    )
}