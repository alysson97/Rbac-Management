# RBAC Management API

API NestJS com autorização RBAC (Role-Based Access Control) declarativa.

## Funcionalidades

- **Autenticação JWT**: Geração e validação de tokens JWT com expiração
- **RBAC Declarativo**: Uso de decoradores `@Roles()` para definir permissões
- **Guards Reutilizáveis**: `JwtAuthGuard` e `RolesGuard` para proteção de rotas
- **Decorator Public**: `@Public()` para rotas sem autenticação
- **Reflector**: Leitura de metadados para autorização declarativa
- **Roles Pré-definidos**: ADMIN, USER, MODERATOR
- **Mensagens de Erro Customizadas**: Respostas específicas para autorização negada
- **CORS Habilitado**: Suporta requisições cross-origin
- **Global Exception Filter**: Tratamento centralizado de exceções

## Arquitetura

### Módulos
- **AuthModule**: Autenticação JWT, estratégia Passport, guards e decoradores
- **UsersModule**: CRUD de usuários com RBAC
- **DemoModule**: Exemplos de endpoints protegidos com diferentes níveis de acesso

### Estrutura de Segurança

```
Controllers
    ↓
    @UseGuards(JwtAuthGuard, RolesGuard)
    ↓
JwtAuthGuard (autentica token)
    ↓
RolesGuard (valida roles via @Roles() decorator)
    ↓
Lógica da rota
```

## Rotas Disponíveis

### Auth
- `POST /auth/login` - Login com username e roles (público)

### Users
- `GET /users` - Lista todos os usuários (ADMIN, MODERATOR)
- `GET /users/:id` - Obtém usuário por ID (ADMIN, USER)
- `GET /users/profile/me` - Perfil do usuário autenticado
- `POST /users` - Cria novo usuário (ADMIN)
- `DELETE /users/:id` - Delete usuário (ADMIN)

### Demo
- `GET /api/demo/public` - Endpoint público
- `GET /api/demo/protected` - Requer autenticação
- `GET /api/demo/admin-only` - Requer role ADMIN
- `GET /api/demo/moderation` - Requer role MODERATOR ou ADMIN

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

### 1. Fazer login como ADMIN

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin_user","roles":["admin"]}'
```

Resposta:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expires_in": 3600
}
```

### 2. Acessar rota protegida com token

```bash
curl -X GET http://localhost:3000/api/demo/admin-only \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

Resposta com sucesso (200):
```json
{
  "message": "Admin access granted"
}
```

### 3. Tentar acessar sem permissão

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"regular_user","roles":["user"]}'
```

```bash
curl -X GET http://localhost:3000/api/demo/admin-only \
  -H "Authorization: Bearer <token_do_user>"
```

Resposta de erro (403):
```json
{
  "statusCode": 403,
  "message": "Access denied: Insufficient permissions",
  "timestamp": "2024-07-09T12:30:00.000Z",
  "path": "/api/demo/admin-only"
}
```

## Exemplo de Implementação em Novo Controller

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../auth/roles.enum';

@Controller('resources')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ResourcesController {
  @Get()
  @Roles(Role.ADMIN, Role.MODERATOR)
  listAll() {
    return { resources: [] };
  }
}
```

