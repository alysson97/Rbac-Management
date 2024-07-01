import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(user: { username: string; roles: string[] }) {
    const payload = { username: user.username, sub: 1, roles: user.roles };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
