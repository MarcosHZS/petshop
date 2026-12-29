const express = require('express');
const cors = require('cors');
const fs = require('node:fs');
const path = require('node:path');

const app = express();
const arquivo = path.join(__dirname, 'data', 'servicos.json');
const arquivoUsuarios = path.join(__dirname, 'data', 'usuarios.json');
const porta = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(`[PetShop Serviços] [${new Date().toLocaleTimeString('pt-BR')}] ${req.method} ${req.originalUrl}`);
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

function verificarArquivo(req, res, next) {
  if (!fs.existsSync(arquivo)) return res.status(500).json({ erro: 'Arquivo de serviços não encontrado' });
  try {
    req.servicos = JSON.parse(fs.readFileSync(arquivo, 'utf8'));
    if (!Array.isArray(req.servicos)) throw new Error('Formato inválido');
    next();
  } catch {
    res.status(500).json({ erro: 'Não foi possível ler os serviços' });
  }
}

function validarId(req, res, next) {
  if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(Number(req.params.id)) || Number(req.params.id) < 1) {
    return res.status(400).json({ erro: 'ID inválido' });
  }
  next();
}

function validarServico(req, res, next) {
  const { nome, preco } = req.body || {};
  if (typeof nome !== 'string' || !nome.trim() || !Number.isFinite(preco) || preco <= 0) {
    return res.status(400).json({ erro: 'Informe nome e preço maior que zero' });
  }
  next();
}

function validarPorteEDuracao(req, res, next) {
  const { portePet, duracaoMinutos } = req.body || {};
  if (!['pequeno', 'medio', 'grande'].includes(portePet) || !Number.isInteger(duracaoMinutos) || duracaoMinutos < 15 || duracaoMinutos > 240) {
    return res.status(400).json({ erro: 'Informe porte pequeno, medio ou grande e duração de 15 a 240 minutos' });
  }
  next();
}

function validarUsuario(req, res, next) {
  const { nome, email, senha } = req.body || {};
  if (typeof nome !== 'string' || !nome.trim() ||
      typeof email !== 'string' || !email.includes('@') ||
      typeof senha !== 'string' || !senha.trim()) {
    return res.status(400).json({ erro: 'Informe nome, email com @ e senha' });
  }
  next();
}

function validarLogin(req, res, next) {
  const { email, senha } = req.body || {};
  if (typeof email !== 'string' || !email.trim() || typeof senha !== 'string' || !senha.trim()) {
    return res.status(400).json({ erro: 'Informe email e senha' });
  }
  next();
}

function dadosServico(body, id) {
  return { id, nome: body.nome.trim(), preco: body.preco, portePet: body.portePet, duracaoMinutos: body.duracaoMinutos };
}

function salvar(servicos) {
  fs.writeFileSync(arquivo, JSON.stringify(servicos, null, 2) + '\n', 'utf8');
}

function lerUsuarios() {
  if (!fs.existsSync(arquivoUsuarios)) return [];
  const usuarios = JSON.parse(fs.readFileSync(arquivoUsuarios, 'utf8'));
  return Array.isArray(usuarios) ? usuarios : [];
}

function salvarUsuarios(usuarios) {
  fs.writeFileSync(arquivoUsuarios, JSON.stringify(usuarios, null, 2) + '\n', 'utf8');
}

function usuarioPublico({ nome, email }) {
  return { nome, email };
}

app.get('/servicos', verificarArquivo, (req, res) => res.json(req.servicos));
app.get('/servicos/:id', validarId, verificarArquivo, (req, res) => {
  const item = req.servicos.find(s => s.id === Number(req.params.id));
  return item ? res.json(item) : res.status(404).json({ erro: 'Serviço não encontrado' });
});
app.post('/servicos', validarServico, validarPorteEDuracao, verificarArquivo, (req, res) => {
  const id = Math.max(0, ...req.servicos.map(s => s.id)) + 1;
  const item = dadosServico(req.body, id);
  req.servicos.push(item);
  salvar(req.servicos);
  res.status(201).json(item);
});
app.put('/servicos/:id', validarId, validarServico, validarPorteEDuracao, verificarArquivo, (req, res) => {
  const index = req.servicos.findIndex(s => s.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ erro: 'Serviço não encontrado' });
  const item = dadosServico(req.body, Number(req.params.id));
  req.servicos[index] = item;
  salvar(req.servicos);
  res.json(item);
});
app.delete('/servicos/:id', validarId, verificarArquivo, (req, res) => {
  const index = req.servicos.findIndex(s => s.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ erro: 'Serviço não encontrado' });
  req.servicos.splice(index, 1);
  salvar(req.servicos);
  res.status(204).end();
});

app.post('/usuarios', validarUsuario, (req, res) => {
  const usuarios = lerUsuarios();
  const email = req.body.email.trim().toLowerCase();
  if (usuarios.some(u => u.email.trim().toLowerCase() === email)) {
    return res.status(409).json({ erro: 'E-mail já cadastrado' });
  }
  const usuario = { nome: req.body.nome.trim(), email: req.body.email.trim(), senha: req.body.senha };
  usuarios.push(usuario);
  salvarUsuarios(usuarios);
  res.status(201).json(usuarioPublico(usuario));
});

app.post('/login', validarLogin, (req, res) => {
  const usuarios = lerUsuarios();
  const email = req.body.email.trim().toLowerCase();
  const usuario = usuarios.find(u => u.email.trim().toLowerCase() === email && u.senha === req.body.senha);
  if (!usuario) return res.status(401).json({ erro: 'E-mail ou senha inválidos' });
  res.json({ mensagem: 'Login realizado com sucesso', usuario: usuarioPublico(usuario) });
});

app.listen(porta, () => console.log(`PetShop Serviços em http://localhost:${porta}`));
