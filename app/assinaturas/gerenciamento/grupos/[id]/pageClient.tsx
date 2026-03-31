'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, ExternalLink, Users, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TransferList from '@/components/transfer-list';
import { useEffect, useState } from 'react';
import {
    atribuirUsuarios,
    desatribuirUsuarios,
    fetchFuncionariosDisponiveis,
    fetchFuncionariosVinculados
} from '@/services/grupos';

export default function PageClient({
    id,
    grupo,
}: any) {
    const isAtivo = grupo.status === 'ATIVO';

    const formatarData = (data: string) => {
        if (!data) return "-";

        return new Intl.DateTimeFormat("pt-BR", {
            dateStyle: "short",
            timeStyle: "short",
        }).format(new Date(data));
    };

    const [left, setLeft] = useState<any[]>([]);
    const [right, setRight] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [atribuidos, setAtribuidos] = useState<string[]>([]);
    const [desatribuidos, setDesatribuidos] = useState<string[]>([]);

    useEffect(() => {
        async function loadData() {
            try {
                setIsLoading(true);

                const [disponiveis, vinculados] = await Promise.all([
                    fetchFuncionariosDisponiveis(id),
                    fetchFuncionariosVinculados(id)
                ]);

                setLeft(
                    disponiveis.map((f: any) => ({
                        id: f.matricula,
                        label: f.nome
                    }))
                );

                setRight(
                    vinculados.map((f: any) => ({
                        id: f.matricula || f.usuario_matricula,
                        label: f.nome
                    }))
                );
            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setIsLoading(false);
            }
        }

        loadData();
    }, [id]);

    return (
        <div className="flex flex-col gap-4 p-6">
            {/* Cards superiores */}
            <Card className="w-full shadow-md border border-gray-200 rounded-2xl border-b-0">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <h1 className="text-xl font-semibold text-gray-800">
                        {grupo.nome}
                    </h1>
                    <Badge
                        className={
                            isAtivo
                                ? 'bg-green-100 text-green-700 border border-green-300'
                                : 'bg-red-100 text-red-700 border border-red-300'
                        }
                    >
                        {grupo.status}
                    </Badge>
                </CardHeader>
                <CardContent>
                    <p>Criado em: {formatarData(grupo.created_at)}</p>
                    <p>Criado por: {grupo.created_by}</p>
                </CardContent>
            </Card>

            {/* Tabs */}
            <Card className="pb-0">
                <CardContent>
                    <Tabs defaultValue="tab1" className='flex flex-col'>
                        <TabsList className="w-full justify-start gap-1 bg-transparent border-b p-0">
                            <TabsTrigger value="tab1" className="data-[state=active]:text-blue-600">
                                <Users className="w-4 h-4" />
                                Atribuir Funcionários
                            </TabsTrigger>
                        </TabsList>

                        {/* TAB 1 */}
                        <TabsContent value="tab1" className="py-6">
                            {isLoading ? (
                                <p>Carregando...</p>
                            ) : (
                                <TransferList
                                    initialLeft={left}
                                    initialRight={right}
                                    leftTitle="Usuários Disponíveis"
                                    rightTitle="Usuários Vinculados"

                                    onMoveToRight={(items) => {
                                        const matriculas = items.map(item => item.id);

                                        setAtribuidos(prev =>
                                            [...new Set([...prev, ...matriculas])]
                                        );

                                        setDesatribuidos(prev =>
                                            prev.filter(item => !matriculas.includes(item))
                                        );
                                    }}

                                    onMoveToLeft={(items) => {
                                        const matriculas = items.map(item => item.id);

                                        setDesatribuidos(prev =>
                                            [...new Set([...prev, ...matriculas])]
                                        );

                                        setAtribuidos(prev =>
                                            prev.filter(item => !matriculas.includes(item))
                                        );
                                    }}

                                    onApply={async () => {
                                        try {
                                            if (atribuidos.length > 0) {
                                                await atribuirUsuarios(id, atribuidos);
                                            }

                                            if (desatribuidos.length > 0) {
                                                await desatribuirUsuarios(id, desatribuidos);
                                            }

                                            // limpa estado após aplicar
                                            setAtribuidos([]);
                                            setDesatribuidos([]);

                                        } catch (error) {
                                            console.error("Erro ao aplicar mudanças:", error);
                                        }
                                    }}

                                    onCancel={() => {
                                        setAtribuidos([]);
                                        setDesatribuidos([]);
                                    }}
                                />
                            )}
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}