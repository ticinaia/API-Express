// controllers/clientesController.js
const Cliente = require('../models/Cliente');

const clientesController = {
  // GET /clientes
  listar(req, res) {
    const clientes = Cliente.listarTodos();
    res.json({ sucesso: true, dados: clientes });
  },

  // GET /clientes/:id
  buscar(req, res) {
    const cliente = Cliente.buscarPorId(req.params.id);
    if (!cliente) {
      return res.status(404).json({ sucesso: false, mensagem: 'Cliente não encontrado' });
    }
    res.json({ sucesso: true, dados: cliente });
  },

  // POST /clientes
  criar(req, res) {
    const { nome, email, endereco } = req.body;
    if (!nome || !email) {
      return res.status(400).json({ sucesso: false, mensagem: 'Campos obrigatórios: nome, email' });
    }
    const novoCliente = Cliente.criar({ nome, email, endereco });
    res.status(201).json({ sucesso: true, dados: novoCliente });
  },

  // PUT /clientes/:id
  atualizar(req, res) {
    const cliente = Cliente.atualizar(req.params.id, req.body);
    if (!cliente) {
      return res.status(404).json({ sucesso: false, mensagem: 'Cliente não encontrado' });
    }
    res.json({ sucesso: true, dados: cliente });
  },

  // DELETE /clientes/:id
  deletar(req, res) {
    const removido = Cliente.deletar(req.params.id);
    if (!removido) {
      return res.status(404).json({ sucesso: false, mensagem: 'Cliente não encontrado' });
    }
    res.json({ sucesso: true, mensagem: 'Cliente removido com sucesso' });
  }
};

module.exports = clientesController;
