import axiosInstance from '../../common/api/axios';

import {
  UNIT_API,
} from './constants/units.constant';

import type {
  CreateUnit,
  UnitResponse,
  UnitsResponse,
  UpdateUnit,
} from './units.types';

export const getUnits = async () => {
  const response =
    await axiosInstance.get<UnitsResponse>(
      UNIT_API.GET,
    );

  return response.data;
};

export const createUnit = async (
  data: CreateUnit,
) => {
  const response =
    await axiosInstance.post<UnitResponse>(
      UNIT_API.CREATE,
      data,
    );

  return response.data;
};

export const updateUnit = async (
  id: number,
  data: UpdateUnit,
) => {
  const response =
    await axiosInstance.put<UnitResponse>(
      `${UNIT_API.UPDATE}/${id}`,
      data,
    );

  return response.data;
};

export const deleteUnit = async (
  id: number,
) => {
  const response =
    await axiosInstance.delete(
      `${UNIT_API.DELETE}/${id}`,
    );

  return response.data;
};