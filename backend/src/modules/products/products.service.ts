import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { ProductsRepository } from './products.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { productMessages } from './constants/products.constant';

@Injectable()
export class ProductsService {
  constructor(
    private readonly productsRepository: ProductsRepository,
  ) {}

  async findAll() {
    const products =
      await this.productsRepository.findAll();

    return {
      success: true,
      message: productMessages.fetched,
      data: products,
    };
  }

  async findById(id: number) {
    const product =
      await this.productsRepository.findById(id);

    if (!product) {
      throw new NotFoundException(
        productMessages.notFound,
      );
    }

    return {
      success: true,
      message: productMessages.fetchedById,
      data: product,
    };
  }

  async create(
    createProductDto: CreateProductDto,
  ) {
    const existingProduct =
      await this.productsRepository.findByName(
        createProductDto.name,
      );

    if (existingProduct) {
      throw new ConflictException(
        productMessages.alreadyExists,
      );
    }

    const units =
      await this.productsRepository.findUnitsByIds(
        createProductDto.unitIds,
      );

    if (
      units.length !==
      createProductDto.unitIds.length
    ) {
      throw new NotFoundException(
        productMessages.invalidUnit,
      );
    }

    const product =
      await this.productsRepository.create(
        createProductDto,
      );

    return {
      success: true,
      message: productMessages.created,
      data: product,
    };
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ) {
    const existingProduct =
      await this.productsRepository.findById(id);

    if (!existingProduct) {
      throw new NotFoundException(
        productMessages.notFound,
      );
    }

    const duplicateProduct =
      await this.productsRepository.findByName(
        updateProductDto.name,
      );

    if (
      duplicateProduct &&
      duplicateProduct.id !== id
    ) {
      throw new ConflictException(
        productMessages.alreadyExists,
      );
    }

    const units =
      await this.productsRepository.findUnitsByIds(
        updateProductDto.unitIds,
      );

    if (
      units.length !==
      updateProductDto.unitIds.length
    ) {
      throw new NotFoundException(
        productMessages.invalidUnit,
      );
    }

    const product =
      await this.productsRepository.update(
        id,
        updateProductDto,
      );

    return {
      success: true,
      message: productMessages.updated,
      data: product,
    };
  }

  async delete(id: number) {
    const product =
      await this.productsRepository.findById(id);

    if (!product) {
      throw new NotFoundException(
        productMessages.notFound,
      );
    }

    await this.productsRepository.delete(id);

    return {
      success: true,
      message: productMessages.deleted,
    };
  }
}