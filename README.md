# API Vendas

API RESTful feita com Node.js e Express usando arquitetura MVC e dados mocados em memória.

## Tecnologias

- Node.js
- Express
- Nodemon

## Estrutura

```text
api-vendas/
├── server.js
├── package.json
└── src/
    ├── controllers/
    ├── data/
    ├── models/
    └── routes/
```

## Como instalar

```bash
npm install
```

## Como executar

Modo normal:

```bash
npm start
```

Modo desenvolvimento:

```bash
npm run dev
```

Servidor disponível em:

```text
http://localhost:3000
```

## Endpoints

### Produtos

- `GET /produtos` lista todos os produtos
- `GET /produtos/:id` busca produto por ID
- `POST /produtos` cria um novo produto
- `PUT /produtos/:id` atualiza um produto
- `DELETE /produtos/:id` remove um produto

Exemplo de body:

```json
{
  "nome": "Notebook",
  "descricao": "Notebook 16GB RAM",
  "preco": 3500,
  "estoque": 8
}
```

### Clientes

- `GET /clientes` lista todos os clientes
- `GET /clientes/:id` busca cliente por ID
- `POST /clientes` cria um novo cliente
- `PUT /clientes/:id` atualiza um cliente
- `DELETE /clientes/:id` remove um cliente

Exemplo de body:

```json
{
  "nome": "Joao Silva",
  "email": "joao@email.com",
  "endereco": {
    "rua": "Rua A, 100",
    "cidade": "Belem",
    "cep": "66000-000"
  }
}
```

### Pedidos

- `GET /pedidos` lista todos os pedidos
- `GET /pedidos/:id` busca pedido por ID
- `POST /pedidos` cria um novo pedido

Exemplo de body:

```json
{
  "clienteId": 1,
  "produtos": [
    {
      "produtoId": 1,
      "quantidade": 2
    }
  ]
}
```

## Observações

- Os dados são armazenados em memória, sem banco de dados.
- Ao reiniciar o servidor, os dados voltam ao estado original dos arquivos em `src/data`.
- A rota raiz `/` mostra um resumo da API e dos endpoints disponíveis.
