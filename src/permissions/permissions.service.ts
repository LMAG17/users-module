import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Permission } from './entities/permission.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionsRepository: Repository<Permission>,
  ) {}

  create(createPermissionDto: CreatePermissionDto, currentUser: User) {
    if (currentUser.company.id !== 1) {
      throw new UnauthorizedException('No permission to create permission');
    }
    const permission = this.permissionsRepository.create(createPermissionDto);
    return this.permissionsRepository.save(permission);
  }

  findAll() {
    return this.permissionsRepository.find();
  }

  findOne(id: number): Promise<Permission | null> {
    return this.permissionsRepository.findOne({ where: { id } });
  }

  update(id: number, updatePermissionDto: UpdatePermissionDto) {
    return this.permissionsRepository.update(id, updatePermissionDto);
  }

  remove(id: number) {
    return this.permissionsRepository.delete(id);
  }
}
