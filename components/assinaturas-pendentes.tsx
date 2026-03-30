
import { DataTable } from './data-table'

// columns.ts
import { ColumnDef } from "@tanstack/react-table";

type assinaturasPendentes = {
    matricula: string;
    nome: string;
    centroCusto: string;
};

type AssinaturasPendentesProps = {
    assinaturasPendentes: assinaturasPendentes[];
};

const formatarData = (data: string) => {
    if (!data) return "-";

    return new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    }).format(new Date(data));
};

export default async function AssinaturasPendentes({ assinaturasPendentes }: AssinaturasPendentesProps) {
    const columns: ColumnDef<assinaturasPendentes>[] = [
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
        }
    ];

    return (
        < DataTable columns={columns} data={assinaturasPendentes} />
    )
}