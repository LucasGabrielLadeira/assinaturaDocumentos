'use client'

import { DataTable } from '@/components/data-table'
import { useTitle } from '@/context/titleContext'
import { columns } from './columns'
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import ModalNovoDocumento from '@/components/modal-novo-documento';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Plus } from 'lucide-react';

type Documento = {
    id: number,
    titulo: string,
    descricao: string | null,
    grupo_id: number,
    documento: string,
    status: "ATIVO" | "INATIVO",
    created_at: string,
    updated_at: string,
    created_by: string,
    assinaturas_count: number,
    usuarios_count: number,
    grupo: {
        id: number
        nome: string
        status: "ATIVO" | "INATIVO",
        created_at: string,
        updated_at: string,
    }
}

type HomeClientProps = {
    documentos: Documento[]
}

export default function HomeClient({ documentos }: HomeClientProps) {
    const { setTitle } = useTitle();

    useEffect(() => {
        setTitle('Documentos')
    }, [setTitle]);

    const [open, setOpen] = useState(false);

    return (
        <div className="p-6 flex flex-col gap-6">
            {/* HEADER */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-xl">
                        <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-semibold text-gray-800">
                            Documentos
                        </h1>
                        <p className="text-sm text-gray-500">
                            Gerencie e acompanhe seus documentos
                        </p>
                    </div>
                </div>

                <Button
                    onClick={() => setOpen(true)}
                    className="flex items-center gap-2 shadow-sm"
                >
                    <Plus className="w-4 h-4" />
                    Novo Documento
                </Button>
            </div>

            {/* CARD TABELA */}
            <Card className="rounded-2xl shadow-sm border border-gray-200">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">
                        Lista de documentos
                    </CardTitle>
                </CardHeader>

                <CardContent className="pt-2">
                    <DataTable columns={columns} data={documentos} primaryColumnId={'titulo'} />
                </CardContent>
            </Card>

            {/* MODAL */}
            <ModalNovoDocumento
                open={open}
                onClose={setOpen}
            />
        </div>
    )
}