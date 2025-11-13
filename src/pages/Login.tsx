import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Container, Database, Lock, Mail, User, GraduationCap } from "lucide-react";
import Footer from "@/components/Footer";

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      // Simula login
      if (formData.email && formData.password) {
        toast.success("Login realizado com sucesso!");
        navigate("/dashboard");
      } else {
        toast.error("Preencha todos os campos");
      }
    } else {
      // Simula registro
      if (formData.email && formData.password && formData.name) {
        toast.success("Conta criada com sucesso!");
        setIsLogin(true);
      } else {
        toast.error("Preencha todos os campos");
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="hidden md:block space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary">
              <Container className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold">Flask Docker Portal</h1>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <GraduationCap className="w-4 h-4 text-primary" />
                <span className="font-medium">Projeto Acadêmico - Faculdade Descomplica</span>
              </div>
              <h2 className="text-4xl font-bold leading-tight">
                Sistema de Container
                <br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  com Flask & Docker
                </span>
              </h2>
            </div>
            <p className="text-muted-foreground text-lg">
              Portal web para demonstração de aplicações containerizadas.
              Desenvolvido com Flask, MySQL e Docker.
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3 text-sm">
              <div className="p-2 rounded-lg bg-muted">
                <Database className="w-4 h-4 text-primary" />
              </div>
              <span className="text-muted-foreground">Banco de dados MySQL integrado</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="p-2 rounded-lg bg-muted">
                <Container className="w-4 h-4 text-primary" />
              </div>
              <span className="text-muted-foreground">Ambiente Docker padronizado</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="p-2 rounded-lg bg-muted">
                <Lock className="w-4 h-4 text-primary" />
              </div>
              <span className="text-muted-foreground">Sistema de autenticação seguro</span>
            </div>
          </div>
        </div>

        {/* Right side - Login Form */}
        <Card className="shadow-xl border-0" style={{ boxShadow: 'var(--shadow-medium)' }}>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">
              {isLogin ? "Entrar no Sistema" : "Criar Conta"}
            </CardTitle>
            <CardDescription>
              {isLogin 
                ? "Entre com suas credenciais para acessar o dashboard" 
                : "Crie uma nova conta para começar"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">Nome Completo</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Digite seu nome"
                      className="pl-10"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-10"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg">
                {isLogin ? "Entrar" : "Criar Conta"}
              </Button>

              <div className="text-center text-sm">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-primary hover:underline"
                >
                  {isLogin 
                    ? "Não tem uma conta? Registre-se" 
                    : "Já tem uma conta? Faça login"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
