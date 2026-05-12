// models/Cliente.js
const clientes = require('../data/clientes');

class Cliente {
  static listarTodos() {
    return clientes;
  }

  static buscarPorId(id) {
    return clientes.find(c => c.id === parseInt(id));
  }

  static criar(dados) {
    //nome,email,endereço que estao no controller
    const novoId = clientes.length > 0 ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
    //pega o tamanho da lista clientes e se (?) for maior que 0, pega o maior id da lista (max) e soma 1, ou seja o proximo id ser'a o maior id pr'e existente + 1. Se a lista estiver vazia, o id ser'a 1.
    const novoCliente = {
      id: novoId,
      nome: dados.nome,
      email: dados.email,
      endereco: dados.endereco
    };
    clientes.push(novoCliente);
    //adiciona o novo cliente na lista de clientes
    return novoCliente;
  }

  static atualizar(id, dados) {
    const index = clientes.findIndex(c => c.id === parseInt(id));
    if (index === -1) return null;

    clientes[index] = {
      ...clientes[index],
      nome: dados.nome ?? clientes[index].nome,
      //?? - use o da esquerda a menos que seja nulo e entao use o da direita, usado em atualizaç~ao parcial de dados.
      email: dados.email ?? clientes[index].email,
      endereco: dados.endereco ?? clientes[index].endereco
    };
    return clientes[index];
  }

  static deletar(id) {
    const index = clientes.findIndex(c => c.id === parseInt(id));
    if (index === -1) return false;
    clientes.splice(index, 1); //va ate o index original e remove 1 elemento com aquele id
    return true;
  }
}

module.exports = Cliente;
