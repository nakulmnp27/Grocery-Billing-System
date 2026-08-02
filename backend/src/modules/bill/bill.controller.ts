import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { BillService } from './bill.service';

@ApiTags('Bill')
@Controller('bill')
export class BillController {
  constructor(
    private readonly billService: BillService,
  ) {}

  @Get('customer/:id')
  @ApiOperation({
    summary: 'Generate customer copy',
  })
  @ApiResponse({
    status: 200,
    description: 'Customer copy generated successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Invoice not found.',
  })
  getCustomerCopy(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.billService.getCustomerCopy(id);
  }

  @Get('internal/:id')
  @ApiOperation({
    summary: 'Generate internal copy',
  })
  @ApiResponse({
    status: 200,
    description: 'Internal copy generated successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Invoice not found.',
  })
  getInternalCopy(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.billService.getInternalCopy(id);
  }
}