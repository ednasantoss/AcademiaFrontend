// server.js — Backend MaxFit Connect
// Instale: npm install express better-sqlite3 bcryptjs jsonwebtoken cors

const express = require('express');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const db = new Database('maxfit.db');

const SECRET = process.env.JWT_SECRET || 'maxfit_secret_2024';

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// ── Tabela ──────────────────────────────────────────────────────────────────
db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        nome       TEXT    NOT NULL,
        email      TEXT    UNIQUE NOT NULL,
        senha      TEXT    NOT NULL,
        criado_em  TEXT    DEFAULT (datetime('now'))
    )
`);

// ── Middleware de autenticação ───────────────────────────────────────────────
function autenticar(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token ausente ou inválido.' });
    }
    try {
        req.usuario = jwt.verify(auth.split(' ')[1], SECRET);
        next();
    } catch {
        return res.status(401).json({ error: 'Token expirado ou inválido.' });
    }
}

// ── POST /api/cadastro ───────────────────────────────────────────────────────
// Chamado pelo Cadastro.jsx ao finalizar matrícula
app.post('/api/cadastro', (req, res) => {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ error: 'Preencha todos os campos.' });
    }
    if (senha.length < 5) {
        return res.status(400).json({ error: 'A senha deve ter pelo menos 5 caracteres.' });
    }

    const hash = bcrypt.hashSync(senha, 10);

    try {
        db.prepare('INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)').run(nome, email, hash);
        res.status(201).json({ message: 'Cadastro realizado com sucesso!' });
    } catch (err) {
        if (err.message.includes('UNIQUE')) {
            return res.status(409).json({ error: 'E-mail já cadastrado.' });
        }
        res.status(500).json({ error: 'Erro interno no servidor.' });
    }
});

// ── POST /api/login ──────────────────────────────────────────────────────────
// Chamado pelo Login.jsx
app.post('/api/login', (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ error: 'Preencha e-mail e senha.' });
    }

    const usuario = db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);

    if (!usuario || !bcrypt.compareSync(senha, usuario.senha)) {
        return res.status(401).json({ error: 'E-mail ou senha inválidos.' });
    }

    const token = jwt.sign(
        { id: usuario.id, email: usuario.email },
        SECRET,
        { expiresIn: '1d' }
    );

    res.json({ token, name: usuario.nome, email: usuario.email });
});

// ── GET /api/me ──────────────────────────────────────────────────────────────
app.get('/api/me', autenticar, (req, res) => {
    const usuario = db
        .prepare('SELECT id, nome, email, criado_em FROM usuarios WHERE id = ?')
        .get(req.usuario.id);

    if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado.' });
    res.json(usuario);
});

// ── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`✅ MaxFit backend rodando em http://localhost:${PORT}`);
});