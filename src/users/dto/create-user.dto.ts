import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { Company } from 'src/companies/entities/company.entity';

export class CreateUserDto {
  @ApiProperty({
    description: 'The name of the user',
    example: 'John Doe',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'The email of the user',
    example: 'user@example.com',
  })
  @IsString()
  email: string;

  @ApiProperty({
    description: 'The password of the user',
    example: 'securePassword123',
  })
  @IsString()
  password: string;

  @ApiProperty({
    description: 'The phone number of the user',
    example: '+1234567890',
  })
  @IsString()
  phoneNumber: string;

  @ApiProperty({
    description: 'The company of the user',
    example: 'Tech Corp',
  })
  @IsString()
  company: Company;

  @ApiProperty({
    description: 'The position of the user',
    example: 'Software Engineer',
  })
  @IsString()
  position: string;
}
