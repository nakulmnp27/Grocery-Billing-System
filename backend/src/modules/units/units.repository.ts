import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';

@Injectable()
export class UnitsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.unit.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findById(id: number) {
    return this.prisma.unit.findFirst({
      where: {
        id,
        isActive: true,
      },
    });
  }

  async findByName(name: string) {
    return this.prisma.unit.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive',
        },
      },
    });
  }

  async create(createUnitDto: CreateUnitDto) {
    return this.prisma.unit.create({
      data: createUnitDto,
    });
  }

  async update(id: number, updateUnitDto: UpdateUnitDto) {
    return this.prisma.unit.update({
      where: { id },
      data: updateUnitDto,
    });
  }

  async delete(id: number) {
    return this.prisma.unit.update({
      where: { id },
      data: {
        isActive: false,
      },
    });
  }

  async restore(id: number) {
    return this.prisma.unit.update({
      where: { id },
      data: {
        isActive: true,
      },
    });
  }
}
