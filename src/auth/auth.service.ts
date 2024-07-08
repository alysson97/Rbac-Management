import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload, AuthResponse } from './auth.types';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(user: { username: string; roles: string[] }): AuthResponse {
    const payload: JwtPayload = { username: user.username, sub: 1, roles: user.roles };
    return {
      access_token: this.jwtService.sign(payload),
      expires_in: 3600,
    };
  }
}
