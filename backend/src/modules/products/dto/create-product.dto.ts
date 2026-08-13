import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min
} from 'class-validator';
import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    example: 'Rice',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    example: '1006',
  })
  @IsOptional()
  @IsString()
  hsnCode?: string;

  @ApiProperty({
    example: 5,
  })
  @IsNumber()
  @Min(0)
  gstPercentage: number;

  @ApiProperty({
    example: [1, 2],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  unitIds: number[];
}
