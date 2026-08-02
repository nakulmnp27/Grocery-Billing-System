export const customerMessages = {
  fetched: 'Customers retrieved successfully.',
  fetchedById: 'Customer retrieved successfully.',
  created: 'Customer created successfully.',
  updated: 'Customer updated successfully.',
  deleted: 'Customer deleted successfully.',
  notFound: 'Customer not found.',
  alreadyExists: 'Customer already exists.',
} as const;

export const customerSwagger = {
  tag: 'Customers',

  getAll: {
    summary: 'Get All Customers',
    description: 'Retrieve all active customers.',
  },

  getById: {
    summary: 'Get Customer',
    description: 'Retrieve customer by ID.',
  },

  create: {
    summary: 'Create Customer',
    description: 'Create a new customer.',
  },

  update: {
    summary: 'Update Customer',
    description: 'Update an existing customer.',
  },

  delete: {
    summary: 'Delete Customer',
    description: 'Soft delete a customer.',
  },
} as const;