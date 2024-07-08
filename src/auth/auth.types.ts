export interface JwtPayload {
  sub: number;
  username: string;
  roles: string[];
  iat?: number;
  exp?: number;
}

export interface AuthResponse {
  access_token: string;
  expires_in?: number;
}

export interface User {
  id: number;
  name: string;
  role: string;
}
