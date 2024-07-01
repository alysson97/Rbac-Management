# RBAC Management API

API NestJS com autorização RBAC (Role-Based Access Control) declarativa.

## Funcionalidades

- **Autenticação JWT**: Geração e validação de tokens JWT
- **RBAC Declarativo**: Uso de decoradores `@Roles()` para definir permissões
- **Guards Reutilizáveis**: `JwtAuthGuard` e `RolesGuard` para proteção de rotas
- **Reflector**: Leitura de metadados para autorização declarativa
- **Roles Pré-definidos**: ADMIN, USER, MODERATOR
- **Mensagens de Erro Customizadas**: Respostas específicas para autorização negada

## Rotas Disponíveis

### Auth
- `POST /auth/login` - Login com username e roles

### Users
- `GET /users` - Lista todos os usuários (ADMIN, MODERATOR)
- `GET /users/:id` - Obtém usuário por ID (ADMIN, USER)
- `POST /users` - Cria novo usuário (ADMIN)
- `DELETE /users/:id` - Delete usuário (ADMIN)
- `GET /users/profile/me` - Perfil do usuário autenticado

## Instalação

```bash
npm install
```

## Execução

```bash
npm run start
```

O servidor iniciará em `http://localhost:3000`

## Exemplo de Uso

### 1. Fazer login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","roles":["admin"]}'
```

Resposta:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Acessar rota protegida

```bash
curl -X GET http://localhost:3000/users \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```
