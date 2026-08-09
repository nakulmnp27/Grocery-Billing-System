import type { ApiResponse } from '../../common/types/api.types';

export type Customer = {
  id: number;

  name: string;

  mobile: string | null;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
};

export type CreateCustomer = {
  name: string;

  mobile: string;
};

export type UpdateCustomer =
  CreateCustomer;

export type CustomersResponse =
  ApiResponse<Customer[]>;

export type CustomerResponse =
  ApiResponse<Customer>;