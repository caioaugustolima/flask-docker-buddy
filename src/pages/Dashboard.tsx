import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container, Database, Activity, Settings, FileCode, Terminal } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleAction = (action: string) => {
    toast.success(`Ação executada: ${action}`);
    console.log(`Dashboard Action: ${action}`);
  };

  const handleLogout = () => {
    toast.info("Logout realizado");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary">
              <Container className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Flask Docker Portal</h1>
              <p className="text-sm text-muted-foreground">Dashboard de Monitoramento</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Sair
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Bem-vindo ao Dashboard</h2>
          <p className="text-muted-foreground">
            Gerencie e monitore seus containers Docker e banco de dados
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <CardDescription>Containers Ativos</CardDescription>
              <CardTitle className="text-3xl">3</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Container className="w-4 h-4" />
                <span>Flask, MySQL, Redis</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent">
            <CardHeader className="pb-3">
              <CardDescription>Conexões DB</CardDescription>
              <CardTitle className="text-3xl">12</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Database className="w-4 h-4" />
                <span>MySQL ativo</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardDescription>Status do Sistema</CardDescription>
              <CardTitle className="text-3xl text-green-600">OK</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Activity className="w-4 h-4" />
                <span>Todos os serviços rodando</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Gerenciar Banco de Dados</CardTitle>
                  <CardDescription>Visualizar e manipular dados do MySQL</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Conectar ao MySQL")}
              >
                <Terminal className="w-4 h-4 mr-2" />
                Conectar ao MySQL
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Ver Tabelas")}
              >
                <FileCode className="w-4 h-4 mr-2" />
                Ver Tabelas
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Container className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <CardTitle>Controle de Containers</CardTitle>
                  <CardDescription>Gerenciar containers Docker</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Listar Containers")}
              >
                <Container className="w-4 h-4 mr-2" />
                Listar Containers
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Ver Logs")}
              >
                <Terminal className="w-4 h-4 mr-2" />
                Ver Logs
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Activity className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <CardTitle>Monitoramento</CardTitle>
                  <CardDescription>Status e métricas do sistema</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Ver Métricas")}
              >
                <Activity className="w-4 h-4 mr-2" />
                Ver Métricas
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Health Check")}
              >
                <Settings className="w-4 h-4 mr-2" />
                Health Check
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <Settings className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <CardTitle>Configurações</CardTitle>
                  <CardDescription>Ajustes do sistema</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Configurar Ambiente")}
              >
                <Settings className="w-4 h-4 mr-2" />
                Configurar Ambiente
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => handleAction("Ver Variáveis")}
              >
                <FileCode className="w-4 h-4 mr-2" />
                Ver Variáveis
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="mt-8 bg-muted/50">
          <CardHeader>
            <CardTitle>Informações do Sistema</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Container Flask:</span>
              <span className="font-mono text-green-600">Running</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">MySQL Database:</span>
              <span className="font-mono text-green-600">Connected</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Porta Flask:</span>
              <span className="font-mono">5000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Porta MySQL:</span>
              <span className="font-mono">3306</span>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
