// columns.ts
import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

export type Documento = {
  id: number;
  titulo: string;
  descricao: string;
  assinaturas_count: number;
  usuarios_count: number;
};



export const columns: ColumnDef<Documento>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "titulo",
    header: "Título",
  },
  {
    accessorKey: "descricao",
    header: "Descrição",
  },
  {
    accessorKey: "assinaturas_count",
    header: "Assinaturas",
  },
  {
    accessorKey: "usuarios_count",
    header: "Funcionários Vinculados",
  },
  {
    id: "acoes",
    header: "Ações",
    cell: ({ row }) => {
      const data = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/assinaturas/gerenciamento/documentos/${data.id}`}>
                Ver
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => onDelete(data)}
              className="text-red-500 focus:text-red-500"
            >
              Excluir
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  }
];
