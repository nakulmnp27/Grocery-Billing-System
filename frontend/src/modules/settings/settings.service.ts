import axiosInstance from '../../common/api/axios';

import type {
  StoreSettings,
  UpdateStoreSettings,
  StoreSettingsResponse,
  UpdateStoreSettingsResponse,
} from './settings.types';

import { SETTINGS_API } from './constants/settings.constant';

export const getStoreSettings = async () => {
  const response =
    await axiosInstance.get<StoreSettingsResponse>(
      SETTINGS_API.GET,
    );

  return response.data;
};

export const updateStoreSettings = async (
  data: UpdateStoreSettings,
) => {
  const response =
    await axiosInstance.put<UpdateStoreSettingsResponse>(
      SETTINGS_API.UPDATE,
      data,
    );

  return response.data;
};