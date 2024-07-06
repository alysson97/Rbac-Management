import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DemoModule } from './demo/demo.module';

@Module({
  imports: [AuthModule, UsersModule, DemoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
