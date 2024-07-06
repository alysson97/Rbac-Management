import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../auth/roles.enum';

@Controller('api/demo')
export class DemoController {
  @Get('public')
  publicEndpoint() {
    return { message: 'This is public', timestamp: new Date() };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get('protected')
  protectedEndpoint() {
    return { message: 'Authenticated user access' };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('admin-only')
  adminOnlyEndpoint() {
    return { message: 'Admin access granted' };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MODERATOR, Role.ADMIN)
  @Get('moderation')
  moderationEndpoint() {
    return { message: 'Moderator or Admin access' };
  }
}
