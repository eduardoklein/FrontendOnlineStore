# Frontend Online Store

Este projeto é uma loja online desenvolvida em React, utilizando a API do Mercado Livre para listar produtos, categorias e detalhes dos itens.

## Funcionalidades

- Busca de produtos por nome ou categoria
- Visualização de detalhes do produto
- Adição de produtos ao carrinho de compras
- Navegação entre páginas usando React Router

## Estrutura de Pastas

- `src/Components/`: Componentes reutilizáveis (ex: ProductCard, ProductCategories)
- `src/Pages/`: Páginas principais (ProductList, Product, ShoppingCart)
- `src/services/`: Funções para consumir a API do Mercado Livre
- `src/css/`: Arquivos de estilo CSS

## Como rodar o projeto

1. Instale as dependências:
   ```sh
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```sh
   npm start
   ```

## Scripts disponíveis

- `npm start`: Inicia o projeto em modo desenvolvimento
- `npm run build`: Gera uma versão de produção
- `npm test`: Executa os testes
- `npm run lint`: Executa o ESLint
- `npm run lint:styles`: Executa o Stylelint

## Observações

- Para mais detalhes sobre a API utilizada, acesse [Mercado Livre API](https://developers.mercadolivre.com.br/pt_br/api-docs-pt-br)
