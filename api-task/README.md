# API Laravel com JWT - CRUD de Usuários

API RESTful desenvolvida com Laravel 10 e autenticação JWT para gerenciamento de usuários.

## Requisitos

- PHP >= 8.1
- Composer
- MySQL/MariaDB
- Extensões PHP: OpenSSL, PDO, Mbstring, Tokenizer, XML, Ctype, JSON, BCMath

## Instalação

1. Clone o repositório ou navegue até o diretório do projeto

2. Instale as dependências:
```bash
composer install
```

3. Copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

4. Gere a chave da aplicação:
```bash
php artisan key:generate
```

5. Gere a chave JWT:
```bash
php artisan jwt:secret
```

6. Configure o banco de dados no arquivo `.env`:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=api_task
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
```

7. Execute as migrations:
```bash
php artisan migrate
```

8. Inicie o servidor de desenvolvimento:
```bash
php artisan serve
```

A API estará disponível em `http://localhost:8000`

## Endpoints

### Autenticação

#### Registrar novo usuário
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "123456",
  "password_confirmation": "123456"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "password": "123456"
}
```

#### Obter usuário autenticado
```
GET /api/auth/me
Authorization: Bearer {token}
```

#### Logout
```
POST /api/auth/logout
Authorization: Bearer {token}
```

#### Atualizar token
```
POST /api/auth/refresh
Authorization: Bearer {token}
```

### Usuários (CRUD)

Todos os endpoints de usuários requerem autenticação JWT.

#### Listar usuários (com paginação)
```
GET /api/users
Authorization: Bearer {token}
```

#### Criar usuário
```
POST /api/users
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Maria Santos",
  "email": "maria@example.com",
  "password": "123456",
  "password_confirmation": "123456"
}
```

#### Visualizar usuário
```
GET /api/users/{id}
Authorization: Bearer {token}
```

#### Atualizar usuário
```
PUT /api/users/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Maria Santos Silva",
  "email": "maria.silva@example.com"
}
```

#### Deletar usuário
```
DELETE /api/users/{id}
Authorization: Bearer {token}
```

## Estrutura de Resposta

### Sucesso
```json
{
  "success": true,
  "message": "Mensagem de sucesso",
  "data": { ... }
}
```

### Erro
```json
{
  "success": false,
  "message": "Mensagem de erro",
  "errors": { ... }
}
```

## Autenticação

A autenticação é feita via JWT (JSON Web Token). Após fazer login ou registro, você receberá um token que deve ser enviado no header `Authorization` de todas as requisições protegidas:

```
Authorization: Bearer {seu_token_jwt}
```

O token expira em 60 minutos por padrão (configurável no `.env` com `JWT_TTL`).

## Próximos Passos

Esta API está preparada para receber novas funcionalidades no futuro. A estrutura está organizada para facilitar a adição de novos recursos.


