// controllers/produtosController.js
const Produto = require('../models/Produto');

const produtosController = {
  // GET /produtos
  listar(req, res) {
    const produtos = Produto.listarTodos();
    res.json({ sucesso: true, dados: produtos });
  },

  // GET /produtos/:id
  buscar(req, res) {
    const produto = Produto.buscarPorId(req.params.id);
    if (!produto) {
      return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado' });
    }
    res.json({ sucesso: true, dados: produto });
  },

  // POST /produtos
  criar(req, res) {
    const { nome, descricao, preco, estoque } = req.body;
    if (!nome || preco === undefined || estoque === undefined) {
      return res.status(400).json({ sucesso: false, mensagem: 'Campos obrigatórios: nome, preco, estoque' });
    }
    const novoProduto = Produto.criar({ nome, descricao, preco, estoque });
    res.status(201).json({ sucesso: true, dados: novoProduto });
  },

  // PUT /produtos/:id
  atualizar(req, res) {
    const produto = Produto.atualizar(req.params.id, req.body);
    if (!produto) {
      return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado' });
    }
    res.json({ sucesso: true, dados: produto });
  },

  // DELETE /produtos/:id
  deletar(req, res) {
    const removido = Produto.deletar(req.params.id);
    if (!removido) {
      return res.status(404).json({ sucesso: false, mensagem: 'Produto não encontrado' });
    }
    res.json({ sucesso: true, mensagem: 'Produto removido com sucesso' });
  }
};

module.exports = produtosController;
