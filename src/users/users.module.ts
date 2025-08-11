import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { PermissionsModule } from 'src/permissions/permissions.module';
import { UserPermissions } from './entities/user-permissions.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserPermissions]),
    forwardRef(() => PermissionsModule),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
