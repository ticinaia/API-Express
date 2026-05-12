// controllers/pedidosController.js
const Pedido = require('../models/Pedido');

const pedidosController = {
  // GET /pedidos
  listar(req, res) {
    const pedidos = Pedido.listarTodos();
    res.json({ sucesso: true, dados: pedidos });
  },

  // GET /pedidos/:id
  buscar(req, res) {
    const pedido = Pedido.buscarPorId(req.params.id);
    if (!pedido) {
      return res.status(404).json({ sucesso: false, mensagem: 'Pedido não encontrado' });
    }
    res.json({ sucesso: true, dados: pedido });
  },

  // POST /pedidos
  criar(req, res) {
    const { clienteId, produtos } = req.body;

    if (!clienteId || !produtos || !Array.isArray(produtos) || produtos.length === 0) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Campos obrigatórios: clienteId (number), produtos (array de { produtoId, quantidade })'
      });
    }

    const resultado = Pedido.criar({ clienteId, produtos });

    if (resultado.erro) {
      return res.status(400).json({ sucesso: false, mensagem: resultado.erro });
    }

    res.status(201).json({ sucesso: true, dados: resultado });
  }
};

module.exports = pedidosController;
