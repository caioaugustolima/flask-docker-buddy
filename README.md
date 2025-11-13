# 🎓 Sistema de Containers com Flask & Docker

> Projeto acadêmico desenvolvido para a disciplina de Fundamentos do Desenvolvimento com Containers - **Faculdade Descomplica**

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como parte de uma atividade avaliativa da Faculdade Descomplica, com foco em demonstrar o funcionamento e as vantagens do uso de containers no desenvolvimento de aplicações web.

O sistema consiste em um portal web simples construído com Flask, que se conecta a um banco de dados MySQL, tudo orquestrado através de containers Docker. O objetivo principal é mapear o comportamento de uma aplicação enquanto ela roda em um ambiente containerizado.

## 🎯 Objetivos de Aprendizado

- Compreender os fundamentos de containerização com Docker
- Configurar e orquestrar múltiplos containers usando Docker Compose
- Integrar uma aplicação Flask com banco de dados MySQL em containers
- Implementar um sistema de autenticação básico
- Entender as vantagens de ambientes de desenvolvimento padronizados

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Flask (Python)
- **Banco de Dados**: MySQL 8.0
- **Containerização**: Docker + Docker Compose
- **Gerenciamento de Estado**: React Hooks

## 🐳 O que são Containers?

Containers são unidades padronizadas de software que empacotam o código da aplicação junto com todas as suas dependências. Isso garante que a aplicação funcione de forma consistente em qualquer ambiente - seja no seu computador, no servidor de produção ou na máquina de outro desenvolvedor.

### Vantagens dos Containers:

✅ **Portabilidade**: "Funciona na minha máquina" deixa de ser problema  
✅ **Isolamento**: Cada container roda de forma independente  
✅ **Eficiência**: Mais leve que máquinas virtuais tradicionais  
✅ **Consistência**: Mesmo ambiente do desenvolvimento à produção  
✅ **Escalabilidade**: Fácil de replicar e escalar horizontalmente

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Docker instalado ([Download Docker](https://www.docker.com/get-started))
- Docker Compose instalado (geralmente já vem com o Docker)
- Git (para clonar o repositório)

### Passo a Passo

1. **Clone o repositório**
```bash
git clone <URL_DO_SEU_REPOSITORIO>
cd <NOME_DA_PASTA>
```

2. **Crie a estrutura de pastas para o Flask**
```bash
mkdir flask-app
mkdir flask-app/templates
```

3. **Copie os arquivos necessários**

Acesse a página de documentação do projeto navegando para `/docs` na interface web ou consulte o arquivo `src/pages/Documentation.tsx` que contém todos os códigos necessários:
- `app.py` (aplicação Flask)
- `requirements.txt` (dependências Python)
- `Dockerfile` (instruções para criar a imagem)
- `docker-compose.yml` (orquestração dos containers)

4. **Inicie os containers**
```bash
docker-compose up --build
```

5. **Configure o banco de dados**
```bash
# Em outro terminal, acesse o container do MySQL
docker exec -it <container-mysql-id> mysql -u root -p
# Senha: rootpassword

# Dentro do MySQL
USE flask_db;

# Execute o SQL para criar a tabela de usuários
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

6. **Acesse a aplicação**

Abra o navegador em: `http://localhost:5000`

## 📁 Estrutura do Projeto

```
├── src/                      # Código React (frontend)
│   ├── components/          # Componentes reutilizáveis
│   ├── pages/              # Páginas da aplicação
│   └── ...
├── flask-app/              # Aplicação Flask (backend)
│   ├── app.py             # Código principal do Flask
│   ├── requirements.txt   # Dependências Python
│   ├── Dockerfile         # Instruções para container
│   └── templates/         # Templates HTML
├── docker-compose.yml     # Orquestração dos containers
└── README.md             # Este arquivo
```

## 🎨 Funcionalidades

- ✨ Interface moderna e responsiva
- 🔐 Sistema de autenticação (login/registro)
- 📊 Dashboard interativo
- 📚 Documentação completa integrada
- 🐳 Ambiente completamente containerizado
- 🗄️ Persistência de dados com MySQL

## 🧪 Comandos Úteis do Docker

```bash
# Ver containers em execução
docker ps

# Ver logs dos containers
docker-compose logs -f

# Parar os containers
docker-compose down

# Reiniciar os containers
docker-compose restart

# Reconstruir as imagens
docker-compose up --build

# Remover volumes (cuidado: apaga os dados do banco)
docker-compose down -v
```

## 📖 Aprendizados

Este projeto demonstra na prática conceitos fundamentais de DevOps e desenvolvimento moderno:

- Como containerizar uma aplicação web
- Gerenciamento de múltiplos serviços com Docker Compose
- Comunicação entre containers (aplicação e banco de dados)
- Persistência de dados em containers
- Boas práticas de desenvolvimento com ambientes isolados

## 👨‍💻 Desenvolvedor

**Caio Lima**

Projeto desenvolvido como atividade avaliativa para a disciplina de Fundamentos do Desenvolvimento com Containers na **Faculdade Descomplica**.

## 📝 Licença

Este é um projeto acadêmico desenvolvido para fins educacionais.

---

⭐ Se este projeto te ajudou a entender melhor sobre containers e Docker, considere dar uma estrela no repositório!
