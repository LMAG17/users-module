import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class AssignPermissionDto {
  @ApiProperty({
    description: 'The id of the user',
    example: 1,
  })
  @IsNumber()
  id: number;

  @ApiProperty({
    description: 'The permission id for the user',
    example: 1,
  })
  @IsNumber()
  permissionId: number;
}
