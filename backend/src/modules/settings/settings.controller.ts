import { Body, Controller, Get, Put } from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { SettingsService } from './settings.service';
import { CreateSettingsDto } from './dto/create-settings.dto';

@ApiTags('Settings')
@Controller('settings')
export class SettingsController {
  constructor(
    private readonly settingsService: SettingsService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Get store settings',
    description: 'Retrieves the current store settings.',
  })
  @ApiResponse({
    status: 200,
    description: 'Store settings retrieved successfully.',
  })
  async getSettings() {
    const settings =await this.settingsService.getSettings();
    return {
      success: true,
      message: 'Store settings fetched successfully.',
      data: settings,
    };
  }

  @Put()
  @ApiOperation({
    summary: 'Create or update store settings',
    description:
      'Creates store settings if they do not exist, otherwise updates the existing settings.',
  })
  @ApiResponse({
    status: 200,
    description: 'Store settings saved successfully.',
  })
  @ApiResponse({
    status: 400,
    description: 'Validation failed.',
  })
  async saveSettings(
    @Body() createSettingsDto: CreateSettingsDto,
  ) {
    const settings = await this.settingsService.saveSettings(createSettingsDto);
    return {
      success: true,
      message: 'Store settings updated successfully.',
      data: settings,
    };
  }
}