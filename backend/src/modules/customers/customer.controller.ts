import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { customerSwagger } from './constants/customer.constant';

@ApiTags(customerSwagger.tag)
@Controller('customers')
export class CustomerController {
  constructor(
    private readonly customerService: CustomerService,
  ) {}

  @Get()
  @ApiOperation(customerSwagger.getAll)
  @ApiResponse({
    status: 200,
    description: 'Success',
  })
  findAll() {
    return this.customerService.findAll();
  }

  @Get(':id')
  @ApiOperation(customerSwagger.getById)
  @ApiResponse({
    status: 200,
    description: 'Success',
  })
  findById(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.customerService.findById(id);
  }

  @Post()
  @ApiOperation(customerSwagger.create)
  @ApiResponse({
    status: 201,
    description: 'Created',
  })
  create(
    @Body() createCustomerDto: CreateCustomerDto,
  ) {
    return this.customerService.create(createCustomerDto);
  }

  @Put(':id')
  @ApiOperation(customerSwagger.update)
  @ApiResponse({
    status: 200,
    description: 'Updated',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    return this.customerService.update(
      id,
      updateCustomerDto,
    );
  }

  @Delete(':id')
  @ApiOperation(customerSwagger.delete)
  @ApiResponse({
    status: 200,
    description: 'Deleted',
  })
  delete(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.customerService.delete(id);
  }
}