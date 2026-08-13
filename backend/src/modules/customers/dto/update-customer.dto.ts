import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

export class UpdateCustomerDto {
  @ApiPropertyOptional({
    example: 'Nakul Prasath',
    description: 'Customer name',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({
    example: '9876543210',
    description: 'Customer mobile number',
  })
  @IsOptional()
  @IsString()
  @Length(10, 10)
  @Matches(/^[0-9]+$/)
  mobile?: string;

  @ApiPropertyOptional({
    example: '45A, Cutchery Street, Gobichettipalayam',
    description: 'Customer address',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  address?: string;
}
