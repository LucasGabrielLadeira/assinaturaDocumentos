import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { fetchDocumento, fetchAssinaturas } from '@/services/documentos';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, ExternalLink, Users, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AssinaturasPendentes from '@/components/assinaturas-pendentes';
import AssinaturasRealizadas from '@/components/assinaturas-realizadas';
import AtribuirFuncionarios from '@/components/atribuir-funcionarios';

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const documento = await fetchDocumento(id);
    const assinaturas = await fetchAssinaturas(id);

    const assinaturasPendentes = assinaturas.filter(
        (assinatura: any) => !assinatura.assinado
    );

    const assinaturasRealizadas = assinaturas.filter(
        (assinatura: any) => assinatura.assinado
    );

    const isAtivo = documento.status === 'ATIVO';

    const formatarData = (data: string) => {
        if (!data) return "-";

        return new Intl.DateTimeFormat("pt-BR", {
            dateStyle: "short",
            timeStyle: "short",
        }).format(new Date(data));
    };

    return (
        <div className="flex flex-col gap-4 p-6">
            {/* Cards superiores */}
            <div className="flex flex-row gap-4 mb-0">
                {/* Card principal - 65% */}
                <Card className="w-[65%] shadow-md border border-gray-200 rounded-2xl border-b-0">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <h1 className="text-xl font-semibold text-gray-800">
                            {documento.titulo}
                        </h1>
                        <Badge
                            className={
                                isAtivo
                                    ? 'bg-green-100 text-green-700 border border-green-300 hover:bg-green-100'
                                    : 'bg-red-100 text-red-700 border border-red-300 hover:bg-red-100'
                            }
                        >
                            {documento.status}
                        </Badge>

                    </CardHeader>
                    <CardContent>
                        <p>Criado em: {formatarData(documento.created_at)}</p>
                        <p>Criado por: {documento.created_by}</p>
                    </CardContent>
                </Card>

                {/* Card secundário - 35% */}
                <Card className="w-[35%] shadow-md border border-gray-200 rounded-2xl self-start">
                    <CardHeader className="pb-2">
                        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                            Descrição
                        </h2>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                        <p className="text-gray-700 text-sm leading-relaxed">
                            {documento.descricao ?? 'N/A'}
                        </p>

                        <Separator className="my-3 h-[2px]" />

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-gray-600">
                                <FileText className="w-5 h-5" />
                                <span className="text-sm">Documento</span>
                            </div>
                            <Button asChild variant="outline" size="sm">
                                <a
                                    href={documento.documento}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Visualizar
                                </a>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <Card className="pb-0 ">
                <CardContent>
                    <Tabs defaultValue="tab1" className='flex flex-col'>
                        <TabsList className="w-full justify-start gap-1 bg-transparent border-b border-gray-200 rounded-none p-0 h-auto">
                            <TabsTrigger
                                value="tab1"
                                className="
                                        flex items-center gap-2 px-4 py-2.5 text-sm font-medium
                                        text-gray-500 rounded-none border-b-2 border-transparent
                                        data-[state=active]:text-blue-600 data-[state=active]:border-blue-600
                                        data-[state=active]:bg-transparent data-[state=active]:shadow-none
                                        hover:text-gray-700 transition-colors
                                    "
                            >
                                <Users className="w-4 h-4" />
                                Atribuir Funcionários
                            </TabsTrigger>
                            <TabsTrigger
                                value="tab2"
                                className="
                                        flex items-center gap-2 px-4 py-2.5 text-sm font-medium
                                        text-gray-500 rounded-none border-b-2 border-transparent
                                        data-[state=active]:text-amber-600 data-[state=active]:border-amber-500
                                        data-[state=active]:bg-transparent data-[state=active]:shadow-none
                                        hover:text-gray-700 transition-colors
                                    "
                            >
                                <Clock className="w-4 h-4" />
                                Assinaturas Pendentes
                            </TabsTrigger>
                            <TabsTrigger
                                value="tab3"
                                className="
                                        flex items-center gap-2 px-4 py-2.5 text-sm font-medium
                                        text-gray-500 rounded-none border-b-2 border-transparent
                                        data-[state=active]:text-green-600 data-[state=active]:border-green-500
                                        data-[state=active]:bg-transparent data-[state=active]:shadow-none
                                        hover:text-gray-700 transition-colors
                                    "
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                Assinaturas Realizadas
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="tab1" className="mt-0 py-6 text-sm text-gray-600">
                            <AtribuirFuncionarios id={id} />
                        </TabsContent>
                        <TabsContent value="tab2" className="mt-0 py-6 text-sm text-gray-600">
                            <AssinaturasPendentes assinaturasPendentes={assinaturasPendentes} />
                        </TabsContent>
                        <TabsContent value="tab3" className="mt-0 py-6 text-sm text-gray-600">
                            <AssinaturasRealizadas assinaturasRealizadas={assinaturasRealizadas} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}