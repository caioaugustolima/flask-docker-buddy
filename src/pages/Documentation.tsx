import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileCode, Terminal, Database, Container } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Documentation = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Documentação do Projeto</h1>
            <p className="text-sm text-muted-foreground">Guia completo de implementação</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCode className="w-5 h-5" />
              Arquivos Flask Necessários
            </CardTitle>
            <CardDescription>
              Copie estes arquivos para seu projeto local
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">📄 app.py</h3>
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
{`from flask import Flask, render_template, request, redirect, url_for, session
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = 'sua_chave_secreta_aqui'

# Configuração do banco de dados
def get_db_connection():
    return mysql.connector.connect(
        host="db",  # Nome do serviço no docker-compose
        user="root",
        password="rootpassword",
        database="flask_db"
    )

@app.route('/')
def index():
    if 'user_id' in session:
        return redirect(url_for('dashboard'))
    return render_template('login.html')

@app.route('/login', methods=['POST'])
def login():
    email = request.form['email']
    password = request.form['password']
    
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM users WHERE email = %s', (email,))
    user = cursor.fetchone()
    conn.close()
    
    if user and check_password_hash(user['password'], password):
        session['user_id'] = user['id']
        session['user_name'] = user['name']
        return redirect(url_for('dashboard'))
    
    return redirect(url_for('index'))

@app.route('/register', methods=['POST'])
def register():
    name = request.form['name']
    email = request.form['email']
    password = generate_password_hash(request.form['password'])
    
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO users (name, email, password) VALUES (%s, %s, %s)',
        (name, email, password)
    )
    conn.commit()
    conn.close()
    
    return redirect(url_for('index'))

@app.route('/dashboard')
def dashboard():
    if 'user_id' not in session:
        return redirect(url_for('index'))
    return render_template('dashboard.html', user_name=session['user_name'])

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)`}
              </pre>
            </div>

            <div>
              <h3 className="font-semibold mb-2">📄 requirements.txt</h3>
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
{`Flask==3.0.0
mysql-connector-python==8.2.0
Werkzeug==3.0.1`}
              </pre>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Container className="w-5 h-5" />
              Dockerfile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
{`FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["python", "app.py"]`}
            </pre>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Container className="w-5 h-5" />
              docker-compose.yml
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
{`version: '3.8'

services:
  web:
    build: .
    ports:
      - "5000:5000"
    volumes:
      - .:/app
    environment:
      - FLASK_ENV=development
    depends_on:
      - db
    networks:
      - flask-network

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: flask_db
    ports:
      - "3306:3306"
    volumes:
      - mysql-data:/var/lib/mysql
    networks:
      - flask-network

networks:
  flask-network:
    driver: bridge

volumes:
  mysql-data:`}
            </pre>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              SQL para criar tabela
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
{`CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}
            </pre>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Terminal className="w-5 h-5" />
              Passo a Passo - Execução
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">1. Criar estrutura do projeto</h4>
                <pre className="bg-muted p-2 rounded mt-2 text-xs">
{`mkdir flask-docker-app
cd flask-docker-app
mkdir templates`}
                </pre>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">2. Criar arquivos</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Copie o conteúdo acima para criar:
                </p>
                <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                  <li>app.py</li>
                  <li>requirements.txt</li>
                  <li>Dockerfile</li>
                  <li>docker-compose.yml</li>
                </ul>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">3. Construir e rodar containers</h4>
                <pre className="bg-muted p-2 rounded mt-2 text-xs">
{`docker-compose up --build`}
                </pre>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">4. Acessar MySQL e criar tabela</h4>
                <pre className="bg-muted p-2 rounded mt-2 text-xs">
{`docker exec -it <container-mysql-id> mysql -u root -p
# Digite: rootpassword
USE flask_db;
# Cole o SQL da tabela users`}
                </pre>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">5. Acessar aplicação</h4>
                <p className="text-sm mt-1">
                  Abra o navegador em: <code className="bg-muted px-2 py-1 rounded">http://localhost:5000</code>
                </p>
              </div>

              <div className="border-l-4 border-accent pl-4">
                <h4 className="font-semibold">Comandos úteis Docker</h4>
                <pre className="bg-muted p-2 rounded mt-2 text-xs">
{`# Ver containers rodando
docker ps

# Ver logs
docker-compose logs -f

# Parar containers
docker-compose down

# Reiniciar
docker-compose restart`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Observações Importantes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>✅ Certifique-se de ter Docker e Docker Compose instalados</p>
            <p>✅ O MySQL pode demorar alguns segundos para inicializar</p>
            <p>✅ Use <code className="bg-muted px-2 py-1 rounded">docker-compose logs db</code> para ver se o MySQL iniciou</p>
            <p>✅ As templates HTML devem estar na pasta <code className="bg-muted px-2 py-1 rounded">templates/</code></p>
            <p>✅ Você precisará criar os arquivos HTML (login.html, dashboard.html)</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Documentation;
