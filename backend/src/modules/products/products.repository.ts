import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    return this.prisma.product.findMany({
      where: {
        isActive: true,
      },
      include: {
        productUnits: {
          include: {
            unit: true,
          },
        },
      },
      orderBy: {
        id: 'desc',
      },
    });
  }

  async findById(id: number) {
    return this.prisma.product.findFirst({
      where: {
        id,
        isActive: true,
      },
      include: {
        productUnits: {
          include: {
            unit: true,
          },
        },
      },
    });
  }

  async findByName(name: string) {
    return this.prisma.product.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive',
        },
        isActive: true,
      },
    });
  }

  async findUnitsByIds(unitIds: number[]) {
    return this.prisma.unit.findMany({
      where: {
        id: {
          in: unitIds,
        },
        isActive: true,
      },
    });
  }

  async create(
    createProductDto: CreateProductDto,
  ) {
    return this.prisma.product.create({
      data: {
        name: createProductDto.name,
        hsnCode: createProductDto.hsnCode,
        gstPercentage: createProductDto.gstPercentage,

        productUnits: {
          create: createProductDto.unitIds.map(
            (unitId) => ({
              unitId,
            }),
          ),
        },
      },
      include: {
        productUnits: {
          include: {
            unit: true,
          },
        },
      },
    });
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ) {
    return this.prisma.$transaction(async (tx) => {
      await tx.productUnit.deleteMany({
        where: {
          productId: id,
        },
      });

      return tx.product.update({
        where: {
          id,
        },
        data: {
          name: updateProductDto.name,
          hsnCode: updateProductDto.hsnCode,
          gstPercentage:
            updateProductDto.gstPercentage,

          productUnits: {
            create: updateProductDto.unitIds.map(
              (unitId) => ({
                unitId,
              }),
            ),
          },
        },
        include: {
          productUnits: {
            include: {
              unit: true,
            },
          },
        },
      });
    });
  }

  async delete(id: number) {
    return this.prisma.product.update({
      where: {
        id,
      },
      data: {
        isActive: false,
      },
    });
  }
}