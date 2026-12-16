# Minha Estante 

projeto de aula de **Git e GitHub**: uma lista de livros para ler.

# Minha Estante Projeto da aula de **Git e GitHub**: uma lista de livros para ler. 
| Parte | Tecnologia | 
|---|---| 
| Backend (`backend/`) | Node.js, Express 5, Sequelize 6, MySQL | 
| Linter | oxlint | 

## Como rodar no computador 
> **Nota:** O banco de dados já está hospedado na nuvem (Clever Cloud). **Não é necessário** criar o banco localmente no MySQL Workbench.
1. **Backend**: 
    ```bash 
    cd backend 
    cp .env.example .env # preencha com as credenciais do banco na Clever Cloud 
    npm install 
    npm run dev 
    ``` 

## Lint 
```bash 
npm run lint # dentro de backend/ 
``` 

## Rotas da API 
| Método | Rota | O que faz | 
|---|---|---| 
| GET | `/api/health` | Confere se a API está no ar | 
| GET | `/api/livros` | Lista os livros | 
| POST | `/api/livros` | Cadastra um livro (`titulo`, `autor`) | 
| PATCH | `/api/livros/:id/lido` | Alterna entre lido e quero ler | 
| DELETE | `/api/livros/:id` | Exclui um livro |