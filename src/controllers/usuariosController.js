import { usuarios } from "../data/usuarios.js";
// Controller de categorias (tabela de apoio): listar e cadastrar.
import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';

const omitirSenha = { senhaHash: true };

async function buscarOuFalhar(id) {
  const usuario = await prisma.usuario.findUnique({ where: { id }, omit: omitirSenha });
  if (!usuario) {
    throw new ErroApi(404, 'Usuário não encontrado');
  }
  return usuario;
}

async function conferirEmailUnico(email, idIgnorado = null) {
  if (email === undefined) return;
  const existente = await prisma.usuario.findUnique({ where: { email } });
  if (existente && existente.id !== idIgnorado) {
    throw new ErroApi(400, 'Dados inválidos', ['Este e-mail já está em uso']);
  }
}

// GET /api/usuarios
export async function getUsuarios(req, res) {
  const usuarios = await prisma.usuario.findMany({ omit: omitirSenha, orderBy: { id: 'asc' } });
  res.json(usuarios);
}

// GET /api/usuarios/:id
export async function getUsuariosById(req, res) {
  const usuario = await buscarOuFalhar(lerId(req.params.id));
  res.json(usuario);
}

// POST /api/usuarios
export async function createUsuarios(req, res) {
  const dados = req.body ?? {};
  validarUsuario(dados);
  await conferirEmailUnico(dados.email);
  const novo = await prisma.usuario.create({
    data: {
      nome: dados.nome,
      email: dados.email,
      senhaHash: dados.senhaHash,
    },
    omit: omitirSenha,
  });
  res.status(201).json(novo);
}

// PUT /api/usuarios/:id
export async function updateUsuarios(req, res) {
  const id = lerId(req.params.id);
  await buscarOuFalhar(id);
  const dados = req.body ?? {};
  validarUsuario(dados, true);
  await conferirEmailUnico(dados.email, id);
  const atualizado = await prisma.usuario.update({
    where: { id },
    data: {
      nome: dados.nome,
      email: dados.email,
      senhaHash: dados.senhaHash,
    },
    omit: omitirSenha,
  });
  res.json(atualizado);
}

// DELETE /api/usuarios/:id
export async function deleteUsuarios(req, res) {
  const id = lerId(req.params.id);
  await buscarOuFalhar(id);
  await prisma.usuario.delete({ where: { id } });
  res.status(204).send();
}

/*
// GET /api/chamados
export async function getUsuarios(req, res) {
  const usuarios = await prisma.usuario.findMany({ orderBy: { id: 'asc' } });
  res.json(usuarios);
}

// GET /api/usuarios/:id
export async function getUsuariosById(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ erro: 'O id precisa ser um número' });
  }
  const usuario = await prisma.usuario.findUnique({ where: { id } });
  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  res.json(usuario);
}

// POST /api/usuarios
export async function createUsuarios(req, res) {
  // req.body vem vazio (undefined) se o cliente não enviar JSON; ?? {} evita o erro
  const { nome, email, senhaHash } = req.body ?? {};
  if (!nome || !email || !senhaHash) {
    throw new ErroApi(400, 'Dados inválidos', ['Preencha os campos obrigatorios']);
  }
  // campos que não chegaram ficam undefined: o banco usa o valor padrão ou deixa vazio
  const novo = await prisma.usuario.create({
    data: {
      nome,
      email,
      senhaHash,
    },
  });
  res.status(201).json(novo);
}

// PUT /api/usuarios/:id
export async function updateUsuarios(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ erro: 'O id precisa ser um número' });
  }
  const existe = await prisma.usuario.findUnique({ where: { id } });
  if (!existe) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  const dados = req.body ?? {};
  if (dados.nome === '') {
    return res.status(400).json({ erro: 'O campo nome não pode ficar vazio' });
  } else if (dados.email === '') {
    return res.status(400).json({ erro: 'O campo email não pode ficar vazio' });
  } else if (dados.senhaHash === '') {
    return res.status(400).json({ erro: 'O campo senha não pode ficar vazio' });
  }
  // campos que não chegaram ficam undefined, e o Prisma não os altera
  const atualizado = await prisma.usuario.update({
    where: { id },
    data: {
      nome: dados.nome,
      email: dados.email,
      senhaHash: dados.senhaHash,
    },
  });
  res.json(atualizado);
}

// DELETE /api/usuarios/:id
export async function deleteUsuarios(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ erro: 'O id precisa ser um número' });
  }
  const existe = await prisma.usuario.findUnique({ where: { id } });
  if (!existe) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  await prisma.usuario.delete({ where: { id } });
  res.status(204).send();
}
  */