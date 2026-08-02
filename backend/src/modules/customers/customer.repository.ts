import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomerRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.customer.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findById(id: number) {
    return this.prisma.customer.findFirst({
      where: {
        id,
        isActive: true,
      },
    });
  }

  async findByMobile(mobile: string) {
    return this.prisma.customer.findFirst({
      where: {
        mobile,
        isActive: true,
      },
    });
  }

  async create(createCustomerDto: CreateCustomerDto) {
    return this.prisma.customer.create({
      data: createCustomerDto,
    });
  }

  async update(
    id: number,
    updateCustomerDto: UpdateCustomerDto,
  ) {
    return this.prisma.customer.update({
      where: {
        id,
      },
      data: updateCustomerDto,
    });
  }

  async delete(id: number) {
    return this.prisma.customer.update({
      where: {
        id,
      },
      data: {
        isActive: false,
      },
    });
  }
}