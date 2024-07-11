export const JWT_CONFIG = {
  SECRET: 'super-secret-key',
  EXPIRES_IN: '1h',
  TOKEN_EXPIRATION_SECONDS: 3600,
};

export const API_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized: Invalid or missing token',
  FORBIDDEN: 'Access denied: Insufficient permissions',
  USER_NOT_FOUND: 'User not found',
  INVALID_CREDENTIALS: 'Invalid credentials',
};

export const ROLE_HIERARCHY = {
  admin: ['admin', 'moderator', 'user'],
  moderator: ['moderator', 'user'],
  user: ['user'],
};
