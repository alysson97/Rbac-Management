export interface RbacDemo {
  endpoint: string;
  method: string;
  requiredRoles: string[];
  description: string;
}

export const RBAC_DEMO_ENDPOINTS: RbacDemo[] = [
  {
    endpoint: '/auth/login',
    method: 'POST',
    requiredRoles: [],
    description: 'Public login endpoint',
  },
  {
    endpoint: '/users',
    method: 'GET',
    requiredRoles: ['admin', 'moderator'],
    description: 'List all users - ADMIN or MODERATOR only',
  },
  {
    endpoint: '/users/:id',
    method: 'GET',
    requiredRoles: ['admin', 'user'],
    description: 'Get user by ID - ADMIN or USER',
  },
  {
    endpoint: '/users',
    method: 'POST',
    requiredRoles: ['admin'],
    description: 'Create user - ADMIN only',
  },
  {
    endpoint: '/users/:id',
    method: 'DELETE',
    requiredRoles: ['admin'],
    description: 'Delete user - ADMIN only',
  },
];
