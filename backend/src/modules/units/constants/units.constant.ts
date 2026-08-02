export const unitMessages = {
  fetched: 'Units retrieved successfully.',
  fetchedById: 'Unit retrieved successfully.',
  created: 'Unit created successfully.',
  updated: 'Unit updated successfully.',
  deleted: 'Unit deleted successfully.',
  notFound: 'Unit not found.',
  alreadyExists: 'Unit already exists.',
} as const;

export const unitSwagger = {
  tag: 'Units',

  getAll: {
    summary: 'Get All Units',
    description: 'Retrieve all active units.',
  },

  getById: {
    summary: 'Get Unit',
    description: 'Retrieve a unit by its ID.',
  },

  create: {
    summary: 'Create Unit',
    description: 'Create a new unit.',
  },

  update: {
    summary: 'Update Unit',
    description: 'Update an existing unit.',
  },

  delete: {
    summary: 'Delete Unit',
    description: 'Soft delete a unit.',
  },
} as const;