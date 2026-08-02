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

import { UnitsService } from './units.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { unitSwagger } from './constants/units.constant';

@ApiTags(unitSwagger.tag)
@Controller('units')
export class UnitsController {
  constructor(private readonly unitsService: UnitsService) {}

  @Get()
  @ApiOperation(unitSwagger.getAll)
  @ApiResponse({ status: 200, description: 'Success' })
  findAll() {
    return this.unitsService.findAll();
  }

  @Get(':id')
  @ApiOperation(unitSwagger.getById)
  @ApiResponse({ status: 200, description: 'Success' })
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.unitsService.findById(id);
  }

  @Post()
  @ApiOperation(unitSwagger.create)
  @ApiResponse({ status: 201, description: 'Created' })
  create(@Body() createUnitDto: CreateUnitDto) {
    return this.unitsService.create(createUnitDto);
  }

  @Put(':id')
  @ApiOperation(unitSwagger.update)
  @ApiResponse({ status: 200, description: 'Updated' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUnitDto: UpdateUnitDto,
  ) {
    return this.unitsService.update(id, updateUnitDto);
  }

  @Delete(':id')
  @ApiOperation(unitSwagger.delete)
  @ApiResponse({ status: 200, description: 'Deleted' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.unitsService.delete(id);
  }
}