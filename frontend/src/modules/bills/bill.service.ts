import axiosInstance from '../../common/api/axios';

import type {BillsResponse} from './bill.types';
import { INVOICE_API } from '../invoice/constants/invoice.constant';

type Params = {
  search?: string;

  status?: string;

  fromDate?: string;

  toDate?: string;
};

export const getBills =
  async (
    params: Params,
  ) => {
    const response =
      await axiosInstance.get<BillsResponse>(
        INVOICE_API.GET_ALL,
        {
          params,
        },
      );

    return response.data;
  };

  export const getBillById =
  async (
    id: number,
  ) => {
    const response =
      await axiosInstance.get(
        `${INVOICE_API.GET_ALL}/${id}`,
      );

    return response.data;
  };