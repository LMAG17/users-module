import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { AssignPermissionDto } from './dto/assign-permission.dto';
import { PermissionsService } from 'src/permissions/permissions.service';
import { UserPermissions } from './entities/user-permissions.entity';
import { RemovePermissionDto } from './dto/remove-permission.dto';
import { WYTECH_COMPANY } from 'src/constants';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserPermissions)
    private readonly userPermissionsRepository: Repository<UserPermissions>,
    private readonly permissionsService: PermissionsService,
  ) {}

  create(createUserDto: CreateUserDto, currentUser: User) {
    if (!currentUser) {
      throw new BadRequestException(
        'Only authenticated users can create new users',
      );
    }
    if (!currentUser.permissions.some((p) => p.permission.name === 'write')) {
      throw new BadRequestException(
        'You do not have permission to create new users',
      );
    }

    if (
      createUserDto.company !== currentUser.company.id &&
      currentUser.company.name !== WYTECH_COMPANY
    ) {
      throw new BadRequestException(
        'You can only create users for your own company',
      );
    }

    const user = this.userRepository.create({
      ...createUserDto,
      company: { id: createUserDto.company },
    });
    return this.userRepository.save(user);
  }

  findAll(currentUser: User) {
    if (!currentUser) {
      throw new BadRequestException(
        'Only authenticated users can view all users',
      );
    } else {
      return this.userRepository.find({
        where: {
          company:
            currentUser.company.name === WYTECH_COMPANY
              ? undefined
              : currentUser.company,
        },
        relations: ['permissions', 'permissions.permission', 'company'],
      });
    }
  }

  findOneById(id: number) {
    return this.userRepository.findOne({
      where: { id },
      relations: ['permissions', 'permissions.permission', 'company'],
    });
  }

  findOne(id: number, currentUser: User) {
    if (!currentUser) {
      throw new BadRequestException('Only authenticated users can view a user');
    }
    return this.userRepository.findOne({
      where: {
        id,
        company:
          currentUser.company.name === WYTECH_COMPANY
            ? undefined
            : currentUser.company,
      },
    });
  }

  update(id: number, updateUserDto: UpdateUserDto, currentUser: User) {
    const user = this.userRepository.findOne({
      where: { id, company: currentUser.company },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (!currentUser) {
      throw new BadRequestException(
        'Only authenticated users can update a user',
      );
    }

    if (
      !currentUser.permissions.some((p) => p.permission.name === 'write') &&
      currentUser.id !== id
    ) {
      throw new BadRequestException(
        'You do not have permission to update this user',
      );
    }

    return this.userRepository.update(id, {
      ...updateUserDto,
      company: { id: currentUser.company.id },
    });
  }

  remove(id: number, currentUser: User) {
    if (!currentUser) {
      throw new BadRequestException(
        'Only authenticated users can delete a user',
      );
    }
    if (!currentUser.permissions.some((p) => p.permission.name === 'delete')) {
      throw new BadRequestException(
        'You do not have permission to delete this user',
      );
    }
    return this.userRepository.delete({ id, company: currentUser.company });
  }

  async findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
      relations: ['permissions', 'permissions.permission', 'company'],
    });
  }

  async assignPermission(
    assignPermissionDto: AssignPermissionDto,
    currentUser: User,
  ) {
    const user = await this.userRepository.findOne({
      where: { id: assignPermissionDto.id },
      relations: ['company'],
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (!currentUser) {
      throw new ForbiddenException(
        'Only authenticated users can assign permissions',
      );
    }

    if (
      !currentUser.permissions.some((p) => p.permission.name === 'write') &&
      currentUser.id !== assignPermissionDto.id
    ) {
      throw new ForbiddenException(
        'You do not have permission to assign permissions to this user',
      );
    }

    if (
      user.company.id !== currentUser.company.id &&
      currentUser.company.name !== WYTECH_COMPANY
    ) {
      throw new ForbiddenException(
        'You can only assign permissions to users in your own company',
      );
    }

    const { id, permissionId } = assignPermissionDto;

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

  async removePermission(
    removePermissionDto: RemovePermissionDto,
    currentUser: User,
  ) {
    const user = await this.userRepository.findOne({
      where: { id: removePermissionDto.id },
      relations: ['company'],
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (!currentUser) {
      throw new UnauthorizedException(
        'Only authenticated users can assign permissions',
      );
    }

    if (
      !currentUser.permissions.some((p) => p.permission.name === 'write') &&
      currentUser.id !== removePermissionDto.id
    ) {
      throw new ForbiddenException(
        'You do not have permission to assign permissions to this user',
      );
    }

    if (
      user.company.id !== currentUser.company.id &&
      currentUser.company.name !== WYTECH_COMPANY
    ) {
      throw new ForbiddenException(
        'You can only assign permissions to users in your own company',
      );
    }
    const { id, permissionId } = removePermissionDto;

    const permission = await this.permissionsService.findOne(permissionId);
    if (!permission) throw new NotFoundException('Permission not found');

    const userPermission = await this.userPermissionsRepository.findOne({
      where: {
        user: { id },
        permission: { id: permissionId },
      },
    });

    if (!userPermission) {
      throw new NotFoundException('User does not have this permission');
    }

    return this.userPermissionsRepository.remove(userPermission);
  }

  validateSession(currentUser: User) {
    if (!currentUser) {
      throw new BadRequestException('User not found');
    }
    return { valid: true };
  }
}
