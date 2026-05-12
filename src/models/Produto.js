// models/Produto.js
const produtos = require('../data/produtos');

class Produto {
  // Retorna todos os produtos
  static listarTodos() {
    return produtos;
  }

  // Busca produto por ID
  static buscarPorId(id) {
    return produtos.find(p => p.id === parseInt(id));
  }

  // Cria novo produto
  static criar(dados) {
    const novoId = produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1;
    const novoProduto = {
      id: novoId,
      nome: dados.nome,
      descricao: dados.descricao,
      preco: dados.preco,
      estoque: dados.estoque
    };
    produtos.push(novoProduto);
    return novoProduto;
  }

  // Atualiza produto existente
  static atualizar(id, dados) {
    const index = produtos.findIndex(p => p.id === parseInt(id));
    if (index === -1) return null;

    produtos[index] = {
      ...produtos[index],
      nome: dados.nome ?? produtos[index].nome,
      descricao: dados.descricao ?? produtos[index].descricao,
      preco: dados.preco ?? produtos[index].preco,
      estoque: dados.estoque ?? produtos[index].estoque
    };
    return produtos[index];
  }

  // Remove produto
  static deletar(id) {
    const index = produtos.findIndex(p => p.id === parseInt(id));
    if (index === -1) return false;
    produtos.splice(index, 1);
    return true;
  }
}

module.exports = Produto;
