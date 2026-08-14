import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsOptional,
  IsPositive,
  Min,
  ValidateNested,
  IsEnum
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

import { CreateInvoiceItemDto } from './create-invoice-item.dto';
import { invoiceStatus } from '../constants/invoice.constant';
import { InvoiceStatus } from '@prisma/client';

export class CreateInvoiceDto {
  @ApiProperty({
    example: 1,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  customerId?: number;

  @ApiProperty({
    type: [CreateInvoiceItemDto],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateInvoiceItemDto)
  items: CreateInvoiceItemDto[];

    @ApiProperty({
  enum: InvoiceStatus,
  example: invoiceStatus.draft,
})
@IsEnum(InvoiceStatus)
status: InvoiceStatus;

@IsOptional()
@IsInt()
parentInvoiceId?: number;
}