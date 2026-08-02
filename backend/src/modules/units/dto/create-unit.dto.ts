import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';

export class CreateUnitDto {
  @ApiProperty({
    example: 'Kg',
    description: 'Name of the unit',
  })
  @IsString()
  @MaxLength(50)
  name: string;
}