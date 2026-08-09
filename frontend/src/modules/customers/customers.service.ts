import axiosInstance from '../../common/api/axios';

import {
  CUSTOMER_API,
} from './constants/customers.constant';

import type {
  CreateCustomer,
  CustomerResponse,
  CustomersResponse,
  UpdateCustomer,
} from './customers.types';

export const getCustomers =
  async () => {
    const response =
      await axiosInstance.get<CustomersResponse>(
        CUSTOMER_API.GET,
      );

    return response.data;
  };

export const createCustomer =
  async (
    data: CreateCustomer,
  ) => {
    const response =
      await axiosInstance.post<CustomerResponse>(
        CUSTOMER_API.CREATE,
        data,
      );

    return response.data;
  };

export const updateCustomer =
  async (
    id: number,
    data: UpdateCustomer,
  ) => {
    const response =
      await axiosInstance.put<CustomerResponse>(
        `${CUSTOMER_API.UPDATE}/${id}`,
        data,
      );

    return response.data;
  };

export const deleteCustomer =
  async (id: number) => {
    const response =
      await axiosInstance.delete(
        `${CUSTOMER_API.DELETE}/${id}`,
      );

    return response.data;
  };