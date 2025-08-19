import { TypeOrmModule } from '@nestjs/typeorm';
import { Company } from 'src/companies/entities/company.entity';
import { User } from 'src/users/entities/user.entity';
import { SeederService } from './seeder.service';
import { Module } from '@nestjs/common';
import { Permission } from 'src/permissions/entities/permission.entity';

@Module({
  providers: [SeederService],
  imports: [TypeOrmModule.forFeature([User, Company, Permission])],
})
export class SeederModule {}
