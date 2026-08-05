export const PRODUCT_API = {
  GET: '/products',

  CREATE: '/products',

  UPDATE: '/products',

  DELETE: '/products',
};

export const GST_OPTIONS = [
  0,
  5,
  12,
  18,
];

export const PRODUCT_MESSAGES = {
  FETCH_ERROR:
    'Failed to load products.',

  CREATE_SUCCESS:
    'Product created successfully.',

  UPDATE_SUCCESS:
    'Product updated successfully.',

  DELETE_SUCCESS:
    'Product deleted successfully.',

  CREATE_ERROR:
    'Failed to create product.',

  UPDATE_ERROR:
    'Failed to update product.',

  DELETE_ERROR:
    'Failed to delete product.',
};

export const PRODUCT_VALIDATION = {
  NAME_REQUIRED:
    'Product name is required.',

  HSN_REQUIRED:
    'HSN code is required.',

  GST_REQUIRED:
    'GST is required.',

  UNIT_REQUIRED:
    'Select at least one unit.',
};