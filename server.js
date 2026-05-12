// server.js - Ponto de entrada da API
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para ler JSON no body das requisições
app.use(express.json());

// Importação das rotas
const produtosRoutes = require('./src/routes/produtosRoutes');
const clientesRoutes = require('./src/routes/clientesRoutes');
const pedidosRoutes  = require('./src/routes/pedidosRoutes');

// Registra as rotas
app.use('/produtos', produtosRoutes);
app.use('/clientes', clientesRoutes);
app.use('/pedidos',  pedidosRoutes);

// ─────────────────────────────────────────────
// ROTA RAIZ: Documentação de todos os endpoints
// ─────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    nome: 'API de Vendas - UNAMA',
    versao: '1.0.0',
    descricao: 'API RESTful com arquitetura MVC e dados mocados',
    endpoints: {
      produtos: {
        'GET    /produtos':     'Lista todos os produtos',
        'GET    /produtos/:id': 'Busca produto por ID',
        'POST   /produtos':     'Cria novo produto  | body: { nome, descricao, preco, estoque }',
        'PUT    /produtos/:id': 'Atualiza produto   | body: { nome?, descricao?, preco?, estoque? }',
        'DELETE /produtos/:id': 'Remove produto'
      },
      clientes: {
        'GET    /clientes':     'Lista todos os clientes',
        'GET    /clientes/:id': 'Busca cliente por ID',
        'POST   /clientes':     'Cria novo cliente  | body: { nome, email, endereco? }',
        'PUT    /clientes/:id': 'Atualiza cliente   | body: { nome?, email?, endereco? }',
        'DELETE /clientes/:id': 'Remove cliente'
      },
      pedidos: {
        'GET    /pedidos':     'Lista todos os pedidos (com cliente e produtos populados)',
        'GET    /pedidos/:id': 'Busca pedido por ID',
        'POST   /pedidos':     'Cria novo pedido   | body: { clienteId, produtos: [{ produtoId, quantidade }] }'
      }
    }
  });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse: http://localhost:${PORT}`);
});
