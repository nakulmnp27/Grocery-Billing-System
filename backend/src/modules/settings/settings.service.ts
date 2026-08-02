import { Injectable } from '@nestjs/common';
import { CreateSettingsDto } from './dto/create-settings.dto';
import { SettingsRepository } from './settings.repository';

@Injectable()
export class SettingsService {
  constructor(
    private readonly settingsRepository: SettingsRepository,
  ) {}

  async getSettings() {
    return this.settingsRepository.findSettings();
  }

  async saveSettings(data: CreateSettingsDto) {
    const settings = await this.settingsRepository.findSettings();

    if (!settings) {
      return this.settingsRepository.create(data);
    }

    return this.settingsRepository.update(settings.id, data);
  }
}