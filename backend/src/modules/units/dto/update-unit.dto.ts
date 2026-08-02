import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateUnitDto {
  @ApiPropertyOptional({
    example: 'Kilogram',
    description: 'Name of the unit',
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  name?: string;
}