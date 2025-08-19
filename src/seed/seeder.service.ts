import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Company } from '../companies/entities/company.entity';
import * as bcrypt from 'bcrypt';
import { Permission } from 'src/permissions/entities/permission.entity';

@Injectable()
export class SeederService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Company) private companyRepo: Repository<Company>,
    @InjectRepository(Permission)
    private permissionRepo: Repository<Permission>,
  ) {}

  async onApplicationBootstrap() {
    let company = await this.companyRepo.findOne({
      where: { name: 'Wytech' },
    });
    if (!company) {
      company = this.companyRepo.create({ name: 'Wytech' });
      await this.companyRepo.save(company);
    }

    const defaultPermissions = [
      'read',
      'write',
      'delete',
    ] as Permission['name'][];
    for (const permName of defaultPermissions) {
      let perm = await this.permissionRepo.findOne({
        where: { name: permName },
      });
      if (!perm) {
        perm = this.permissionRepo.create({ name: permName });
        await this.permissionRepo.save(perm);
      }
    }

    let user = await this.userRepo.findOne({
      where: { email: 'admin@wytech.com' },
    });
    if (!user) {
      const allPermissions = await this.permissionRepo.find();
      const salt = await bcrypt.genSalt(10);
      const password = await bcrypt.hash('admin123', salt);

      user = this.userRepo.create({
        name: 'Admin',
        email: 'admin@wytech.com',
        password: password,
        phoneNumber: '000000000',
        company,
        position: 'Administrador',
        permissions: allPermissions.map((permission) => ({
          permission,
        })),
      });
      await this.userRepo.save(user);
    }
    console.log('✅ Datos iniciales creados');
  }
}
