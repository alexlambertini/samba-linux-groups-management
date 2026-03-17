import * as React from "react"
import { useUsers, useGroups } from "@/hooks/useData"
import { UserTable } from "@/components/dashboard/UserTable"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToastStore } from "@/store/toastStore"
import { LogOut, Users, Layers } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useNavigate } from "react-router-dom"

export function DashboardPage() {
  const { data: users, isLoading: usersLoading, error: usersError } = useUsers()
  const { data: groups, isLoading: groupsLoading } = useGroups()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const handleLogout = () => {
    logout()
    addToast("Logout realizado com sucesso", "success")
    navigate("/login")
  }

  if (usersLoading || groupsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (usersError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-error mb-4">Erro ao carregar dados</h2>
          <p className="text-textSecondary">{usersError.message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold">Samba + Linux Groups</h1>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Usuários Samba</CardTitle>
              <Users className="h-4 w-4 text-textSecondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users?.length || 0}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Grupos Linux</CardTitle>
              <Layers className="h-4 w-4 text-textSecondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groups?.length || 0}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Table */}
        <Card>
          <CardHeader>
            <CardTitle>Usuários e Grupos</CardTitle>
            <CardDescription>
              Gerencie a correlação entre usuários Samba e grupos Linux
            </CardDescription>
          </CardHeader>
          <CardContent>
            {users && <UserTable data={users} />}
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="text-center text-sm text-textSecondary pt-6">
          <p>Desenvolvido por Alexandre Lambertini</p>
          <p className="mt-1">v1.0.0</p>
        </footer>
      </main>
    </div>
  )
}