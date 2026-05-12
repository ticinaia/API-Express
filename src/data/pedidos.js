let pedidos = [
  {
    id: 1,
    clienteId: 1,
    produtos: [
      { produtoId: 1, quantidade: 1 },
      { produtoId: 2, quantidade: 2 }
    ],
    total: 3699.79,
    status: "concluido",
    dataCriacao: "2026-05-01T10:00:00Z"
  },
  {
    id: 2,
    clienteId: 2,
    produtos: [
      { produtoId: 3, quantidade: 1 },
      { produtoId: 5, quantidade: 1 }
    ],
    total: 759.80,
    status: "pendente",
    dataCriacao: "2026-05-08T14:30:00Z"
  }
];

module.exports = pedidos;
