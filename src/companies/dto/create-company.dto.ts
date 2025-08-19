import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateCompanyDto {
  @ApiProperty({
    example: 'Tech Innovators',
    description: 'The name of the company',
  })
  @IsString()
  name: string;
}
