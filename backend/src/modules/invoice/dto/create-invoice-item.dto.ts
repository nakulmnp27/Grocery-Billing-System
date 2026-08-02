import {
  IsInt,
  IsNumber,
  IsPositive,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInvoiceItemDto {
  @ApiProperty({
    example: 1,
  })
  @IsInt()
  @IsPositive()
  productId: number;

  @ApiProperty({
    example: 1,
  })
  @IsInt()
  @IsPositive()
  unitId: number;

  @ApiProperty({
    example: 2,
  })
  @IsNumber()
  @IsPositive()
  quantity: number;

  @ApiProperty({
    example: 40,
  })
  @IsNumber()
  @IsPositive()
  purchaseRate: number;

  @ApiProperty({
    example: 10,
  })
  @IsNumber()
  @IsPositive()
  profitPerUnit: number;
}