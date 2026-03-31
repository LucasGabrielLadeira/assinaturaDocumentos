// columns.ts
import { ColumnDef } from "@tanstack/react-table";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { deleteGrupo } from "@/services/grupos";

export type Grupo = {
  id: number
  nome: string
  status: "ATIVO" | "INATIVO",
  created_at: string,
  updated_at: string,
}


export const columns: ColumnDef<Grupo>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "nome",
    header: "Nome",
  },
  {
    accessorKey: "created_at",
    header: "Criado em",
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
            <DropdownMenuItem>
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/assinaturas/gerenciamento/grupos/${data.id}`}>
                  Gerenciar Usuários
                </Link>
              </Button>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => deleteGrupo(data.id)}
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
