import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UnitsRepository } from './units.repository';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { unitMessages } from './constants/units.constant';

@Injectable()
export class UnitsService {
  constructor(private readonly unitsRepository: UnitsRepository) {}

  async findAll() {
    const units = await this.unitsRepository.findAll();

    return {
      success: true,
      message: unitMessages.fetched,
      data: units,
    };
  }

  async findById(id: number) {
    const unit = await this.unitsRepository.findById(id);

    if (!unit) {
      throw new NotFoundException(unitMessages.notFound);
    }

    return {
      success: true,
      message: unitMessages.fetchedById,
      data: unit,
    };
  }

  async create(createUnitDto: CreateUnitDto) {
    const existingUnit = await this.unitsRepository.findByName(
      createUnitDto.name,
    );

    if (existingUnit) {
      if (existingUnit.isActive) {
        throw new ConflictException(unitMessages.alreadyExists);
      }

      const restoredUnit = await this.unitsRepository.restore(
        existingUnit.id,
      );

      return {
        success: true,
        message: unitMessages.created,
        data: restoredUnit,
      };
    }

    const unit = await this.unitsRepository.create(createUnitDto);

    return {
      success: true,
      message: unitMessages.created,
      data: unit,
    };
  }

  async update(id: number, updateUnitDto: UpdateUnitDto) {
    const unit = await this.unitsRepository.findById(id);

    if (!unit) {
      throw new NotFoundException(unitMessages.notFound);
    }

    const updatedUnit = await this.unitsRepository.update(
      id,
      updateUnitDto,
    );

    return {
      success: true,
      message: unitMessages.updated,
      data: updatedUnit,
    };
  }

  async delete(id: number) {
    const unit = await this.unitsRepository.findById(id);

    if (!unit) {
      throw new NotFoundException(unitMessages.notFound);
    }

    await this.unitsRepository.delete(id);

    return {
      success: true,
      message: unitMessages.deleted,
    };
  }
}
