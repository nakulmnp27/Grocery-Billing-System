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
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Get all products',
  })
  @ApiResponse({
    status: 200,
    description: 'Products fetched successfully.',
  })
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get product by ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Product fetched successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found.',
  })
  findById(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.productsService.findById(id);
  }

  @Post()
  @ApiOperation({
    summary: 'Create product',
  })
  @ApiBody({
    type: CreateProductDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Product created successfully.',
  })
  @ApiResponse({
    status: 409,
    description: 'Product already exists.',
  })
  create(
    @Body()
    createProductDto: CreateProductDto,
  ) {
    return this.productsService.create(
      createProductDto,
    );
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Update product',
  })
  @ApiBody({
    type: UpdateProductDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Product updated successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found.',
  })
  update(
    @Param('id', ParseIntPipe)
    id: number,
    @Body()
    updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(
      id,
      updateProductDto,
    );
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete product',
  })
  @ApiResponse({
    status: 200,
    description: 'Product deleted successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found.',
  })
  delete(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.productsService.delete(id);
  }
}