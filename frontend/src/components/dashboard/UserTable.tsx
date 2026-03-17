import * as React from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { User } from "@/hooks/useData"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useSearchUsers } from "@/hooks/useData"

interface UserTableProps {
  data: User[]
}

export function UserTable({ data }: UserTableProps) {
  const [searchUser, setSearchUser] = React.useState("")
  const [selectedGroup, setSelectedGroup] = React.useState("")

  // Obter todos os grupos únicos para filtro
  const allGroups = React.useMemo(() => {
    const groups = new Set<string>()
    data.forEach(user => user.grupos.forEach(g => groups.add(g)))
    return Array.from(groups)
  }, [data])

  // Filtrar dados baseado em busca e grupo
  const filteredData = React.useMemo(() => {
    return data.filter(user => {
      const matchesUser = !searchUser || user.usuario.toLowerCase().includes(searchUser.toLowerCase())
      const matchesGroup = !selectedGroup || user.grupos.includes(selectedGroup)
      return matchesUser && matchesGroup
    })
  }, [data, searchUser, selectedGroup])

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "usuario",
      header: "Usuário",
      cell: ({ row }) => <div className="font-medium">{row.original.usuario}</div>,
    },
    {
      accessorKey: "grupos",
      header: "Grupos",
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1">
          {row.original.grupos.map((group) => (
            <Badge key={group} variant="outline" className="bg-primary/10 text-primary">
              {group}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const user = row.original
        return (
          <Button variant="ghost" size="sm" onClick={() => console.log("Editar", user)}>
            Editar
          </Button>
        )
      },
    },
  ]

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex flex-wrap gap-4">
        <Input
          placeholder="Buscar usuário..."
          value={searchUser}
          onChange={(e) => setSearchUser(e.target.value)}
          className="max-w-xs"
        />
        <select
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="">Todos os grupos</option>
          {allGroups.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      </div>

      {/* Tabela */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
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
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}