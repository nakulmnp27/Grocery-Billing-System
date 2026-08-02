import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSettingsDto } from './dto/create-settings.dto';

@Injectable()
export class SettingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findSettings() {
    return this.prisma.storeSetting.findFirst();
  }

  async create(data: CreateSettingsDto) {
    return this.prisma.storeSetting.create({
      data,
    });
  }

  async update(id: number, data: CreateSettingsDto) {
    return this.prisma.storeSetting.update({
      where: { id },
      data,
    });
  }
}