import type { ApiResponse } from '../../common/types/api.types';

export type StoreSettings = {
  id?: number;

  storeName: string;

  ownerName: string;

  phoneNumber: string;

  email: string;

  gstNumber: string;

  address: string;

  currency: string;

  invoicePrefix: string;

  invoiceStartingNumber: number;

  createdAt?: string;

  updatedAt?: string;
};

export type UpdateStoreSettings = {
  storeName: string;
  ownerName: string;
  phoneNumber: string;
  email: string;
  gstNumber: string;
  address: string;
};

export type StoreSettingsResponse =
  ApiResponse<StoreSettings | null>;

export type UpdateStoreSettingsResponse =
  ApiResponse<UpdateStoreSettings>;