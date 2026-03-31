'use client'

import { DataTable } from '@/components/data-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { fetchDocumentosAssinados, fetchDocumentosPendentes } from '@/services/documentos';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';
import { columns } from './columns';
import { CardGrid } from '@/components/card-grid';

export default function Home() {
    const [pendentes, setPendentes] = useState<any[]>([]);
    const [historico, setHistorico] = useState<any[]>([]);

    const [loadingPendentes, setLoadingPendentes] = useState(true);
    const [loadingHistorico, setLoadingHistorico] = useState(false);

    const [hasLoadedHistorico, setHasLoadedHistorico] = useState(false);

    useEffect(() => {
        async function loadPendentes() {
            try {
                setLoadingPendentes(true);
                const res = await fetchDocumentosPendentes();
                setPendentes(res);
            } catch (e) {
                console.error(e);
            } finally {
                setLoadingPendentes(false);
            }
        }

        loadPendentes();
    }, []);
    async function loadHistorico() {
        if (hasLoadedHistorico) return;

        try {
            setLoadingHistorico(true);
            const res = await fetchDocumentosAssinados();
            setHistorico(res);
            setHasLoadedHistorico(true);
        } catch (e) {
            console.error(e);
        } finally {
            setLoadingHistorico(false);
        }
    }

    return (
        <Tabs defaultValue="pendentes" className="flex flex-col">

            <TabsList className="w-full justify-start border-b bg-transparent p-0">

                <TabsTrigger value="pendentes"
                    className="
                    flex items-center gap-2 px-4 py-2.5 text-sm font-medium
                    text-gray-500 rounded-none border-b-2 border-transparent
                    data-[state=active]:text-blue-600 data-[state=active]:border-b-blue-600
                    data-[state=active]:bg-transparent data-[state=active]:shadow-none
                    hover:text-gray-700 transition-colors">
                    Pendentes ({pendentes.length})
                </TabsTrigger>

                <TabsTrigger
                    value="historico"
                    onClick={loadHistorico}
                    className="
                    flex items-center gap-2 px-4 py-2.5 text-sm font-medium
                    text-gray-500 rounded-none border-b-2 border-transparent
                    data-[state=active]:text-blue-600 data-[state=active]:border-b-blue-600
                    data-[state=active]:bg-transparent data-[state=active]:shadow-none
                    hover:text-gray-700 transition-colors">
                    Histórico ({historico.length})
                </TabsTrigger>

            </TabsList>

            {/* PENDENTES */}
            <TabsContent value="pendentes" className="py-4">
                {loadingPendentes ? (
                    <p>Carregando pendentes...</p>
                ) : (
                    <CardGrid columns={columns} data={pendentes} />
                )}
            </TabsContent>

            {/* HISTÓRICO */}
            <TabsContent value="historico" className="py-4">
                {loadingHistorico ? (
                    <p>Carregando histórico...</p>
                ) : hasLoadedHistorico ? (
                    <CardGrid columns={columns} data={historico} />
                ) : (
                    <p className="text-gray-500 text-sm">
                        Clique na aba para carregar o histórico
                    </p>
                )}
            </TabsContent>

        </Tabs>
    );
}
