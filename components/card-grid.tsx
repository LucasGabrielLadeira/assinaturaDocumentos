import { ColumnDef, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table"
import { Input } from "./ui/input"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { Eye, Pen } from "lucide-react"

type DataTableProps<TData, TValue> = {
    columns: ColumnDef<TData, TValue>[]
    data: TData[],
    primaryColumnId: string | null
}

export function CardGrid<TData, TValue>({
    columns,
    data,
    primaryColumnId = null
}: DataTableProps<TData, TValue>) {
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        initialState: {
            pagination: {
                pageSize: 10,
                pageIndex: 0,
            },
        },
    })

    const rows = table.getRowModel().rows
    const visibleRows = rows.slice(
        0,
        (table.getState().pagination.pageIndex + 1) *
        table.getState().pagination.pageSize
    )
    const loadMoreRef = useRef<HTMLDivElement | null>(null)
    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                if (table.getCanNextPage()) {
                    table.nextPage()
                }
            }
        })

        if (loadMoreRef.current) {
            observer.observe(loadMoreRef.current)
        }

        return () => observer.disconnect()
    }, [table])

    return (
        <div className="space-y-4">
            {/* Filtro + Page size */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <Input
                    placeholder="Pesquisar..."
                    value={(table.getState().globalFilter as string) ?? ''}
                    onChange={event => table.setGlobalFilter(event.target.value)}
                    className="max-w-sm bg-white shadow-sm focus-visible:ring-1 focus-visible:ring-primary"
                />
            </div>

            {/* MOBILE */}
            <div className="space-y-3">
                {table.getRowModel().rows.map(row => {
                    const data = row.original as any

                    const formatDate = (date: string) => {
                        return new Date(date).toLocaleDateString('pt-BR')
                    }

                    return (
                        <div
                            key={row.id}
                            className="rounded-xl border bg-white shadow-sm p-4 space-y-3"
                        >
                            {/* Título */}
                            <div className="flex items-start justify-between">
                                <div className="font-semibold text-base leading-tight">
                                    {data.titulo}
                                </div>

                                {/* Status */}
                                <span
                                    className={`text-xs px-2 py-1 rounded-full font-medium
                        ${data.status === 'ATIVO'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-gray-100 text-gray-600'
                                        }`}
                                >
                                    {data.status}
                                </span>
                            </div>

                            {/* Descrição (se existir) */}
                            {data.descricao && (
                                <div className="text-sm text-muted-foreground">
                                    {data.descricao}
                                </div>
                            )}

                            {/* Infos */}
                            <div className="flex items-center justify-between text-sm text-muted-foreground">

                                <span>Criado em: {formatDate(data.created_at)}</span>
                            </div>

                            {/* Ações */}
                            <div className="pt-2 border-t flex flex-col gap-2">
                                <Link className="flex items-center gap-2 w-full p-3 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 active:scale-[0.98] transition" href={data.documento}>
                                    <Eye size={18} />
                                    <span className="text-sm font-medium">Visualizar</span>
                                </Link>

                                <Link className="flex items-center gap-2 w-full p-3 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 active:scale-[0.98] transition" href={`/assinaturas/${data.id}/assinar`}>
                                    <Pen size={18} />
                                    <span className="text-sm font-medium">Assinar</span>
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div ref={loadMoreRef} className="h-10" />
        </div>
    )
}