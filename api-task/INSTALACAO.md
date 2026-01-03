# Instruções de Instalação

## Passo a Passo

1. **Instalar dependências do Composer:**
```bash
composer install
```

2. **Criar arquivo .env:**
```bash
cp .env.example .env
```

Se o arquivo `.env.example` não existir, crie um arquivo `.env` com o seguinte conteúdo:

```
APP_NAME=Laravel
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_TIMEZONE=UTC
APP_URL=http://localhost

APP_LOCALE=pt_BR
APP_FALLBACK_LOCALE=pt_BR
APP_FAKER_LOCALE=pt_BR

BCRYPT_ROUNDS=12

LOG_CHANNEL=stack
LOG_STACK=single
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=api_task
DB_USERNAME=root
DB_PASSWORD=

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=null

BROADCAST_CONNECTION=log
FILESYSTEM_DISK=local
QUEUE_CONNECTION=database

CACHE_STORE=database
CACHE_PREFIX=

MEMCACHED_HOST=127.0.0.1

REDIS_CLIENT=phpredis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=log
MAIL_HOST=127.0.0.1
MAIL_PORT=2525
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="${APP_NAME}"

JWT_SECRET=
JWT_TTL=60
```

3. **Gerar chave da aplicação:**
```bash
php artisan key:generate
```

4. **Gerar chave JWT:**
```bash
php artisan jwt:secret
```

5. **Configurar banco de dados:**
   - Crie um banco de dados MySQL chamado `api_task` (ou o nome que preferir)
   - Atualize as credenciais no arquivo `.env`

6. **Executar migrations:**
```bash
php artisan migrate
```

7. **Iniciar servidor:**
```bash
php artisan serve
```

A API estará disponível em `http://localhost:8000`

## Testando a API

### 1. Registrar um usuário:
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "123456",
    "password_confirmation": "123456"
  }'
```

### 2. Fazer login:
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "123456"
  }'
```

### 3. Listar usuários (use o token retornado no login):
```bash
curl -X GET http://localhost:8000/api/users \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```


