import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCompanyDto } from './dto/create-company.dto';
import { Company } from './entities/company.entity';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private readonly companiesRepository: Repository<Company>,
  ) {}
  create(createCompanyDto: CreateCompanyDto) {
    const company = this.companiesRepository.create(createCompanyDto);
    return this.companiesRepository.save(company);
  }

  findAll() {
    return this.companiesRepository.find({ relations: ['users'] });
  }

  findOne(id: number) {
    return this.companiesRepository.findOne({ where: { id }, relations: ['users'] });
  }

  remove(id: number) {
    return this.companiesRepository.delete(id);
  }
}
