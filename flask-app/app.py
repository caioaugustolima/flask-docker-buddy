from flask import Flask, render_template, request, redirect, url_for, session
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = 'sua_chave_secreta_aqui_123'

def get_db_connection():
    return mysql.connector.connect(
        host='db',
        user='root',
        password='rootpassword',
        database='flask_db'
    )

@app.route('/')
def index():
    return render_template('login.html')

@app.route('/register', methods=['POST'])
def register():
    name = request.form['name']
    email = request.form['email']
    password = generate_password_hash(request.form['password'])
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute('INSERT INTO users (name, email, password) VALUES (%s, %s, %s)',
                      (name, email, password))
        conn.commit()
        return redirect(url_for('index'))
    except mysql.connector.Error as err:
        return f"Erro: {err}"
    finally:
        cursor.close()
        conn.close()

@app.route('/login', methods=['POST'])
def login():
    email = request.form['email']
    password = request.form['password']
    
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM users WHERE email = %s', (email,))
    user = cursor.fetchone()
    
    cursor.close()
    conn.close()
    
    if user and check_password_hash(user['password'], password):
        session['user_id'] = user['id']
        session['user_name'] = user['name']
        return render_template('dashboard.html', name=user['name'])
    else:
        return 'Login falhou!'

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
