import axiosInstance from '../../common/api/axios';

import {
  INVOICE_API,
} from './constants/invoice.constant';

import type {
  CreateInvoice,
  CustomersDropdownResponse,
  InvoiceResponse,
  ProductsDropdownResponse,
} from './invoice.types';

export const getInvoiceCustomers =
  async () => {
    const response =
      await axiosInstance.get<CustomersDropdownResponse>(
        INVOICE_API.GET_CUSTOMERS,
      );

    return response.data;
  };

export const getInvoiceProducts =
  async () => {
    const response =
      await axiosInstance.get<ProductsDropdownResponse>(
        INVOICE_API.GET_PRODUCTS,
      );

    return response.data;
  };

export const createInvoice =
  async (
    data: CreateInvoice,
  ) => {
    const response =
      await axiosInstance.post<InvoiceResponse>(
        INVOICE_API.CREATE,
        data,
      );

    return response.data;
  };

export const getDraftInvoice =
  async (
    customerId: number,
  ) => {
    const response =
      await axiosInstance.get<InvoiceResponse>(
        `${INVOICE_API.GET_DRAFT}/${customerId}`,
      );

    return response.data;
  };

  export const getEditDraftInvoice =
  async (
    parentInvoiceId: number,
  ) => {
    const response =
      await axiosInstance.get<InvoiceResponse>(
        `${INVOICE_API.GET_EDIT_DRAFT}/${parentInvoiceId}`,
      );

    return response.data;
  };

  export const getInvoiceById =
  async (
    invoiceId: number,
  ) => {
    const response =
      await axiosInstance.get<InvoiceResponse>(
        `/invoices/${invoiceId}`,
      );

    return response.data;
  };