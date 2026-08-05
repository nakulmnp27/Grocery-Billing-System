import { useCallback, useEffect, useState } from 'react';

import toast from 'react-hot-toast';

import {
  createUnit,
  deleteUnit,
  getUnits,
  updateUnit,
} from '../units.service';

import {
  UNIT_MESSAGES,
} from '../constants/units.constant';

import type {
  CreateUnit,
  Unit,
  UpdateUnit,
} from '../units.types';

function useUnits() {
  const [units, setUnits] =
    useState<Unit[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [deleteLoading, setDeleteLoading] =
    useState(false);

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [
    deleteDialogOpen,
    setDeleteDialogOpen,
  ] = useState(false);

  const [selectedUnit, setSelectedUnit] =
    useState<Unit | null>(null);

  const fetchUnits = useCallback(async () => {
    try {
      setLoading(true);

      const result = await getUnits();

      setUnits(result?.data ?? []);
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          UNIT_MESSAGES.FETCH_ERROR,
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

  const openAddDialog = () => {
    setSelectedUnit(null);
    setDialogOpen(true);
  };

  const openEditDialog = (
    unit: Unit,
  ) => {
    setSelectedUnit(unit);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setSelectedUnit(null);
  };

  const openDeleteDialog = (
    unit: Unit,
  ) => {
    setSelectedUnit(unit);
    setDeleteDialogOpen(true);
  };

  const closeDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setSelectedUnit(null);
  };

  const saveUnit = async (
    data: CreateUnit | UpdateUnit,
  ) => {
    try {
      setSaving(true);

      if (selectedUnit) {
        const result =
          await updateUnit(
            selectedUnit.id,
            data,
          );

        setUnits((previous) =>
          previous.map((unit) =>
            unit.id ===
            result.data.id
              ? result.data
              : unit,
          ),
        );

        toast.success(
          UNIT_MESSAGES.UPDATE_SUCCESS,
        );
      } else {
        const result =
          await createUnit(data);

        setUnits((previous) => [
          ...previous,
          result.data,
        ]);

        toast.success(
          UNIT_MESSAGES.CREATE_SUCCESS,
        );
      }

      closeDialog();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          (selectedUnit
            ? UNIT_MESSAGES.UPDATE_ERROR
            : UNIT_MESSAGES.CREATE_ERROR),
      );
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!selectedUnit) {
      return;
    }

    try {
      setDeleteLoading(true);

      await deleteUnit(selectedUnit.id);

      setUnits((previous) =>
        previous.filter(
          (unit) =>
            unit.id !==
            selectedUnit.id,
        ),
      );

      toast.success(
        UNIT_MESSAGES.DELETE_SUCCESS,
      );

      closeDeleteDialog();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          UNIT_MESSAGES.DELETE_ERROR,
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  return {
    units,

    loading,

    saving,

    deleteLoading,

    dialogOpen,

    deleteDialogOpen,

    selectedUnit,

    openAddDialog,

    openEditDialog,

    closeDialog,

    saveUnit,

    openDeleteDialog,

    closeDeleteDialog,

    confirmDelete,
  };
}

export default useUnits;