import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { InvoiceService } from './invoice.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { GetInvoicesDto } from './dto/get-invoices.dto';

@ApiTags('Invoices')
@Controller('invoices')
export class InvoiceController {
  constructor(
    private readonly invoiceService: InvoiceService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Get all invoices',
  })
  @ApiResponse({
    status: 200,
    description: 'Invoices fetched successfully.',
  })
  findAll(
    @Query()
    query: GetInvoicesDto,
  ) {
    return this.invoiceService.findAll(
      query,
    );
  }

  @Get('draft/:customerId')
  findDraftByCustomerId(
    @Param(
      'customerId',
      ParseIntPipe,
    )
    customerId: number,
  ) {
    return this.invoiceService.findDraftByCustomerId(
      customerId,
    );
  }
    @Get('edit-draft/:parentInvoiceId')
findEditDraft(
  @Param(
    'parentInvoiceId',
    ParseIntPipe,
  )
  parentInvoiceId: number,
) {
  return this.invoiceService.findEditDraft(
    parentInvoiceId,
  );
}
  @Get(':id')
  @ApiOperation({
    summary: 'Get invoice by id',
  })
  @ApiResponse({
    status: 200,
    description: 'Invoice fetched successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Invoice not found.',
  })
  findById(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.invoiceService.findById(id);
  }

  @Post()
  @ApiOperation({
    summary: 'Create invoice',
  })
  @ApiBody({
    type: CreateInvoiceDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Invoice created successfully.',
  })
  @ApiResponse({
    status: 404,
    description:
      'Customer, Product or Unit not found.',
  })
  create(
    @Body()
    createInvoiceDto: CreateInvoiceDto,
  ) {
    return this.invoiceService.create(
      createInvoiceDto,
    );
  }
}