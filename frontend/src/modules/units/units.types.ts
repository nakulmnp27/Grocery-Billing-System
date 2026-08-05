import type { ApiResponse } from '../../common/types/api.types';

export type Unit = {
    id: number;

    name: string;

    isActive: boolean;

    createdAt: string;

    updatedAt: string;
};

export type CreateUnit = {
  name: string;
};

export type UpdateUnit = {
  name: string;
};

export type UnitsResponse =
  ApiResponse<Unit[]>;

export type UnitResponse =
  ApiResponse<Unit>;