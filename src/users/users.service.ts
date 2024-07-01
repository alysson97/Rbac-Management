import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'John Admin', role: 'admin' },
    { id: 2, name: 'Jane User', role: 'user' },
  ];

  getAll() {
    return this.users;
  }

  getOne(id: number) {
    return this.users.find((u) => u.id === id);
  }

  create(user: any) {
    this.users.push({ ...user, id: this.users.length + 1 });
    return user;
  }

  delete(id: number) {
    this.users = this.users.filter((u) => u.id !== id);
    return { success: true };
  }
}
