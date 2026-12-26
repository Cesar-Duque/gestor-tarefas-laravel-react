# Gestor de Tarefas

Aplicação para organizar tarefas por categoria, prioridade e vencimento. A API é feita em Laravel, e a interface, em React.

![Lista de tarefas com status, prioridade, vencimento e categorias](docs/tela.png)

## O que dá para fazer

- Criar conta, entrar e sair. Cada pessoa vê só as próprias tarefas.
- Criar, editar, concluir e excluir tarefas.
- Filtrar por status, prioridade e categoria, ordenar e navegar por páginas.
- Ver quais tarefas estão atrasadas.
- Criar, editar e excluir categorias.

A API também aceita subtarefas, mas elas ainda não aparecem na interface.

## Tecnologias

- **API:** PHP 8, Laravel 8, Sanctum e MySQL
- **Interface:** React 19, React Router, React Bootstrap e Axios

## Como rodar

Você precisa de PHP 8.0 ou mais novo, Composer, Node.js e MySQL.

### 1. API

```bash
git clone https://github.com/Cesar-Duque/gestor-tarefas-laravel-react.git
cd gestor-tarefas-laravel-react
composer install
cp .env.example .env
php artisan key:generate
```

Crie um banco vazio no MySQL e preencha `DB_DATABASE`, `DB_USERNAME` e `DB_PASSWORD` no `.env`. Depois:

```bash
php artisan migrate
php artisan serve
```

A API fica em `http://localhost:8000/api`.

### 2. Interface

Em outro terminal, a partir da pasta do projeto:

```bash
cd client
npm install
npm start
```

Abra `http://localhost:3000` e crie uma conta. Para usar outro endereço de API, defina `REACT_APP_API_URL` antes de `npm start`. A API só aceita chamadas de `http://localhost:3000`; para mudar isso, edite `config/cors.php`.

## Rotas da API

Fora o cadastro e o login, todas pedem o cabeçalho `Authorization: Bearer <token>`.

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/register` | Cria a conta e devolve o token |
| POST | `/api/login` | Entra e devolve o token |
| GET | `/api/user` | Mostra o usuário atual |
| POST | `/api/logout` | Invalida o token atual |
| GET, POST | `/api/categories` | Lista ou cria categorias |
| GET, PUT, DELETE | `/api/categories/{id}` | Mostra, edita ou exclui uma categoria |
| GET, POST | `/api/tasks` | Lista ou cria tarefas |
| GET, PUT, DELETE | `/api/tasks/{id}` | Mostra, edita ou exclui uma tarefa |
| PATCH | `/api/tasks/{id}/toggle` | Conclui ou reabre uma tarefa |
| POST | `/api/tasks/{id}/subtasks` | Cria uma subtarefa |
| PATCH | `/api/subtasks/{id}/toggle` | Conclui ou reabre uma subtarefa |
| DELETE | `/api/subtasks/{id}` | Exclui uma subtarefa |

A lista de tarefas aceita `status`, `prioridade`, `category_id`, `sort`, `dir`, `per_page` e `page`.

## Organização

- `app/Http/Controllers`: recebe a requisição e devolve a resposta.
- `app/Http/Requests`: valida os dados.
- `app/Services`: regras de tarefas, categorias e login.
- `app/Http/Resources`: formato das respostas.
- `client/src`: páginas, componentes e serviços da interface.
