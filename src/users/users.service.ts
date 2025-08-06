import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { AssignPermissionDto } from './dto/assign-permission.dto';
import { PermissionsService } from 'src/permissions/permissions.service';
import { UserPermissions } from './entities/user-permissions.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserPermissions)
    private readonly userPermissionsRepository: Repository<UserPermissions>,
    private readonly permissionsService: PermissionsService,
  ) {}

  create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create(createUserDto);
    return this.userRepository.save(user);
  }

  findAll() {
    return this.userRepository.find();
  }

  findOne(id: number) {
    return this.userRepository.findOne({
      where: { id },
    });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.userRepository.update(id, updateUserDto);
  }

  remove(id: number) {
    return this.userRepository.delete(id);
  }

  async assignPermission(assignPermissionDto: AssignPermissionDto) {
    const { id, permissionId } = assignPermissionDto;

    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    const permission = await this.permissionsService.findOne(permissionId);
    if (!permission) throw new NotFoundException('Permission not found');

    const existingRelation = await this.userPermissionsRepository.findOne({
      where: {
        user: { id },
        permission: { id: permissionId },
      },
    });

    if (existingRelation) {
      throw new BadRequestException('User already has this permission');
    }

    const userPermission = this.userPermissionsRepository.create({
      user,
      permission,
    });

    return this.userPermissionsRepository.save(userPermission);
  }
}
