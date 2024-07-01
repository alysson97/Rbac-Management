import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../auth/roles.enum';
import { CurrentUser } from '../auth/current-user.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @Roles(Role.ADMIN, Role.MODERATOR)
  getAll() {
    return this.usersService.getAll();
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.USER)
  getOne(@Param('id') id: string) {
    return this.usersService.getOne(parseInt(id));
  }

  @Post()
  @Roles(Role.ADMIN)
  create(@Body() user: any) {
    return this.usersService.create(user);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  delete(@Param('id') id: string) {
    return this.usersService.delete(parseInt(id));
  }

  @Get('profile/me')
  getProfile(@CurrentUser() user: any) {
    return user;
  }
}
