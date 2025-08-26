import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCompanyDto } from './dto/create-company.dto';
import { Company } from './entities/company.entity';
import { User } from 'src/users/entities/user.entity';
import { WYTECH_COMPANY } from 'src/constants';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private readonly companiesRepository: Repository<Company>,
  ) {}

  create(createCompanyDto: CreateCompanyDto, currentUser: User) {
    if (
      !currentUser.permissions.some(
        (p) => p.permission.name === 'write-company',
      ) ||
      currentUser.company.name !== WYTECH_COMPANY
    ) {
      throw new UnauthorizedException('No permission to create company');
    }
    const company = this.companiesRepository.create(createCompanyDto);
    return this.companiesRepository.save(company);
  }

  findAll(currentUser: User) {
    if (!currentUser.permissions.some((p) => p.permission.name === 'read')) {
      throw new UnauthorizedException('No permission to read companies');
    } else if (currentUser.company.name === WYTECH_COMPANY) {
      return this.companiesRepository.find({ relations: ['users'] });
    } else {
      return this.companiesRepository.find({
        relations: ['users'],
        where: { id: currentUser.company.id },
      });
    }
  }

  findOne(id: number) {
    return this.companiesRepository.findOne({
      where: { id },
      relations: ['users'],
    });
  }

  remove(id: number) {
    return this.companiesRepository.delete(id);
  }
}
