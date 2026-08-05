import { useCallback, useEffect, useState } from 'react';

import toast from 'react-hot-toast';

import PageHeader from '../../common/components/PageHeader';

import {
  getStoreSettings,
  updateStoreSettings,
} from './settings.service';

import {
  SETTINGS_MESSAGES,
} from './constants/settings.constant';

import StoreSettingsForm from './components/StoreSettingsForm';

import type { StoreSettings, UpdateStoreSettings } from './settings.types';

function SettingsPage() {
  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const [settings, setSettings] =
    useState<StoreSettings | null>(null);

  const fetchStoreSettings = useCallback(async () => {
    try {
      setLoading(true);

      const result = await getStoreSettings();

      const storeSettings = result?.data ?? null;

      setSettings(storeSettings);

      if (!storeSettings) {
        setIsEditing(true);
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        SETTINGS_MESSAGES.FETCH_ERROR;

      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStoreSettings();
  }, [fetchStoreSettings]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = async (
    data: UpdateStoreSettings,
  ) => {
    try {
      setSaving(true);

      const result = await updateStoreSettings(data);

      const updatedSettings = result?.data ?? null;

      setSettings(updatedSettings);

      toast.success(
        result?.message ??
          SETTINGS_MESSAGES.UPDATE_SUCCESS,
      );

      setIsEditing(false);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        SETTINGS_MESSAGES.UPDATE_ERROR;

      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Store Settings"
        subtitle="Manage your business information."
      />

      <StoreSettingsForm
        loading={loading}
        saving={saving}
        settings={settings}
        isEditing={isEditing}
        onEdit={handleEdit}
        onCancel={handleCancel}
        onSave={handleSave}
      />
    </>
  );
}

export default SettingsPage;