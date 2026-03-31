'use client'

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from '@tanstack/react-table'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type DataTableProps<TData, TValue> = {
    columns: ColumnDef<TData, TValue>[]
    data: TData[],
    primaryColumnId?: string | null
}

export function DataTable<TData, TValue>({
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

                <div className="flex items-center gap-2 text-sm">
                    <span>Mostrar</span>

                    <select
                        value={table.getState().pagination.pageSize}
                        onChange={e => table.setPageSize(Number(e.target.value))}
                        className="rounded-md border bg-white px-2 py-1 shadow-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        {[5, 10, 25, 50, 100].map(size => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>

                    <span>registros</span>
                </div>
            </div>

            {/* MOBILE */}
            <div className="md:hidden space-y-3">
                {table.getRowModel().rows.map(row => {
                    const primaryCell = row.getVisibleCells().find(
                        cell => cell.column.id === primaryColumnId
                    )

                    return (
                        <div
                            key={row.id}
                            className="rounded-xl border bg-white shadow-sm p-4 space-y-3"
                        >
                            {/* Título principal */}
                            {primaryCell && (
                                <div className="text-base text-center font-semibold">
                                    {flexRender(
                                        primaryCell.column.columnDef.cell,
                                        primaryCell.getContext()
                                    )}
                                </div>
                            )}

                            {/* Restante dos campos */}
                            <div className="space-y-1">
                                {row.getVisibleCells()
                                    .filter(cell => cell.column.id !== primaryColumnId)
                                    .map(cell => (
                                        <div
                                            key={cell.id}
                                            className="flex justify-between text-sm"
                                        >
                                            <span className="text-muted-foreground">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </span>

                                            <span className="text-right">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </span>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Tabela */}
            <div className="hidden md:block rounded-xl border bg-white shadow-sm">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map(headerGroup => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <TableHead
                                        key={header.id}
                                        className="cursor-pointer select-none bg-muted font-semibold text-muted-foreground hover:bg-muted transition"
                                        onClick={header.column.getToggleSortingHandler()}
                                    >
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                        {{
                                            asc: ' 🔼',
                                            desc: ' 🔽',
                                        }[header.column.getIsSorted() as string] ?? null}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map(row => (
                                <TableRow key={row.id}
                                    className="hover:bg-muted/50 transition even:bg-muted/20">
                                    {row.getVisibleCells().map(cell => (
                                        <TableCell key={cell.id}
                                            className='py-3'>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="text-center py-6 text-muted-foreground"
                                >
                                    Nenhum registro encontrado
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Paginação */}
            <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                    Página {table.getState().pagination.pageIndex + 1} de{' '}
                    {table.getPageCount()}
                </span>

                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="hover:bg-primary hover:text-white transition"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Anterior
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="hover:bg-primary hover:text-white transition"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Próxima
                    </Button>
                </div>
            </div>
        </div>
    )
}
