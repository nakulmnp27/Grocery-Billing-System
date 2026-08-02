import {
  IsEmail,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSettingsDto {
  @ApiProperty({
    example: 'Nakul Super Market',
    description: 'Name of the store',
  })
  @IsString()
  @MaxLength(100)
  storeName: string;

  @ApiPropertyOptional({
    example: 'Nakul Prasath M',
    description: 'Owner of the store',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  ownerName?: string;

  @ApiPropertyOptional({
    example: '33ABCDE1234F1Z5',
    description: 'GST Number of the store',
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  gstNumber?: string;

  @ApiProperty({
    example: '9876543210',
    description: 'Store contact number',
  })
  @IsString()
  @Matches(/^[6-9]\d{9}$/, {
    message: 'Phone number must be a valid 10-digit Indian mobile number.',
  })
  phoneNumber: string;

  @ApiPropertyOptional({
    example: 'store@example.com',
    description: 'Store email address',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    example: '123, Anna Nagar, Chennai, Tamil Nadu - 600040',
    description: 'Complete store address',
  })
  @IsString()
  @MaxLength(500)
  address: string;
}