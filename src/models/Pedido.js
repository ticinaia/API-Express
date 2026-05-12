// models/Pedido.js
const pedidos = require('../data/pedidos');
const Produto = require('./Produto');
const Cliente = require('./Cliente');

class Pedido {
  static listarTodos() {
    // Popula os dados de cliente e produtos em cada pedido
    return pedidos.map(pedido => this._popular(pedido));
  }

  static buscarPorId(id) {
    const pedido = pedidos.find(p => p.id === parseInt(id));
    if (!pedido) return null;
    return this._popular(pedido);
  }

  static criar(dados) {
    // Valida se o cliente existe
    const cliente = Cliente.buscarPorId(dados.clienteId);
    if (!cliente) return { erro: 'Cliente não encontrado' };

    // Valida e calcula o total
    let total = 0;
    for (const item of dados.produtos) {
      const produto = Produto.buscarPorId(item.produtoId);
      if (!produto) return { erro: `Produto ID ${item.produtoId} não encontrado` };
      if (produto.estoque < item.quantidade) return { erro: `Estoque insuficiente para "${produto.nome}"` };
      total += produto.preco * item.quantidade;
    }

    const novoId = pedidos.length > 0 ? Math.max(...pedidos.map(p => p.id)) + 1 : 1;
    const novoPedido = {
      id: novoId,
      clienteId: dados.clienteId,
      produtos: dados.produtos,
      total: parseFloat(total.toFixed(2)),
      status: 'pendente',
      dataCriacao: new Date().toISOString()
    };
    pedidos.push(novoPedido);
    return this._popular(novoPedido);
  }

  // Popula cliente e produtos no objeto pedido
  static _popular(pedido) {
    const cliente = Cliente.buscarPorId(pedido.clienteId);
    const produtosDetalhados = pedido.produtos.map(item => {
      const produto = Produto.buscarPorId(item.produtoId);
      return { ...item, produto };
    });
    return { ...pedido, cliente, produtos: produtosDetalhados };
  }
}

module.exports = Pedido;
