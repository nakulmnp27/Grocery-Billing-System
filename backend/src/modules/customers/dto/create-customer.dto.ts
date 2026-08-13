import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateCustomerDto {
  @ApiProperty({
    example: 'Nakul',
    description: 'Customer name',
  })
  @IsString()
  @MaxLength(100)
  name: string;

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
