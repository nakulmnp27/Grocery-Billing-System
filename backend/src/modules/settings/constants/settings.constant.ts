export const settingsMessages = {
  fetched: 'Store settings fetched successfully.',
  created: 'Store settings created successfully.',
  updated: 'Store settings updated successfully.',
  notFound: 'Store settings not found.',
} as const;

export const settingsSwagger = {
  tag: 'Settings',

  get: {
    summary: 'Get Store Settings',
    description: 'Retrieve the current store settings.',
  },

  save: {
    summary: 'Save Store Settings',
    description:
      'Create store settings if they do not exist, otherwise update the existing settings.',
  },
} as const;

export const settingsDefaults = {
  currency: 'INR',
  invoicePrefix: 'INV',
  invoiceStartingNumber: 1,
} as const;