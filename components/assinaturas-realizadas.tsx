"use client";

import { DataTable } from './data-table'
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";

type assinaturasRealizadas = {
    usuario_matricula: string;
    nome: string;
    centro_custo: string;
    assinado_em: string;
    arquivo_assinatura: string;
};

type AssinaturasRealizadasProps = {
    assinaturasRealizadas: assinaturasRealizadas[];
};

const formatarData = (data: string) => {
    if (!data) return "-";

    return new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    }).format(new Date(data));
};

export default function AssinaturasRealizadas({ assinaturasRealizadas }: AssinaturasRealizadasProps) {

    const columns: ColumnDef<assinaturasRealizadas>[] = [
        {
            accessorKey: "usuario_matricula",
            header: "Matricula",
        },
        {
            accessorKey: "nome",
            header: "Nome",
        },
        {
            accessorKey: "centro_custo",
            header: "Centro de Custo",
        },
        {
            accessorKey: "assinado_em",
            header: "Data Assinatura",
            cell: ({ row }) => formatarData(row.getValue("assinado_em")),
        },
        {
            accessorKey: "arquivo_assinatura",
            header: "Visualizar Assinatura",
            cell: ({ row }) => {
                const url = row.getValue("arquivo_assinatura") as string;

                if (!url) return "-";

                return (
                    <a href={url} target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="icon">
                            <Eye className="w-4 h-4" />
                        </Button>
                    </a>
                );
            },
        }
    ];

    return (
        <DataTable columns={columns} data={assinaturasRealizadas} />
    )
}